/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
// angular import
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// project import
import tableData from 'src/fake-data/default-data.json';

import {  HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormControl, FormBuilder, FormArray, ReactiveFormsModule } from '@angular/forms';
import { Api } from 'src/app/theme/shared/service/api.service';
import { RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';
import { IconService, IconDirective } from '@ant-design/icons-angular';
import { FallOutline, GiftOutline, MessageOutline, RiseOutline, SettingOutline } from '@ant-design/icons-angular/icons';

@Component({
  selector: 'app-blog-page',
  imports: [CommonModule,RouterModule,ReactiveFormsModule,QuillModule],
  templateUrl: './blog-page.component.html',
  styleUrls: ['./blog-page.component.scss']
})
export class BlogPageComponent implements  OnInit {
    private iconService = inject(IconService);

  recentPosts = tableData;

  subCategory1: any;
  subCategory2: any;
  subCategory3: any;
  subCategory4: any;
  blogForm!: FormGroup;
  quillEditor: any;
  selectedImages: File[] = [];
  selectedBlog: any;
  categories = signal<any>([]);
  allSubCategories = signal<any>([]);
  allSubCategories_1 = signal<any>([]);
  allSubCategories_2 = signal<any>([]);
  allParentAndSubCategories: any;
  allBlogs = signal<any>([]);;
  hideBlogData = signal(false);
   toolbarOptions = [
  ['bold', 'italic', 'underline', 'strike'],        // toggled buttons
  ['blockquote', 'code-block'],
  // ['link', 'image', 'video', 'formula'],
  ['link', 'image', 'formula'],

  [{ 'header': 1 }, { 'header': 2 }],               // custom button values
  [{ 'list': 'ordered'}, { 'list': 'bullet' }, { 'list': 'check' }],
  [{ 'script': 'sub'}, { 'script': 'super' }],      // superscript/subscript
  [{ 'indent': '-1'}, { 'indent': '+1' }],          // outdent/indent
  [{ 'direction': 'rtl' }],                         // text direction

  [{ 'size': ['small', false, 'large', 'huge'] }],  // custom dropdown
  [{ 'header': [1, 2, 3, 4, 5, 6, false] }],

  [{ 'color': [] }, { 'background': [] }],          // dropdown with defaults from theme
  [{ 'font': [] }],
  [{ 'align': [] }],

  ['clean']                                         // remove formatting button
];
  modules = {
    toolbar: {
      // container: [['bold', 'italic', 'underline'], ['image']],
      container: this.toolbarOptions,
      handlers: {
        image: this.imageHandler.bind(this),
      },
    },
  };

  formData = new FormData();
  blogTagInput = new FormControl('');
  // eslint-disable-next-line @typescript-eslint/no-wrapper-object-types
  editBlogStatus: Boolean = false;
  selectedFile!: File;
  editPostImageUrl:string[]=[];
  editPostImageRemove:string[]=[];
  selectedBlogIndex!:number

  private apiService = inject(Api);
  private fb = inject(FormBuilder);
  constructor() {
      this.iconService.addIcon(...[RiseOutline, FallOutline, SettingOutline, GiftOutline, MessageOutline]);
  
  }

  ngOnInit(): void {
    this.getAllBlog();
    this.getCategories();
    this.initBlogForm();
   
  }
getAllBlog(){
 this.apiService.getAllBlog().subscribe(
      (response: any) => {
        // console.log(response);
        this.allBlogs.set(response.data);
        this.hideBlogData.set(true);
      },
      (error) => {
        console.error('Error fetching blogs:', error);
      }
    );
}
     trackById(blog: any): any {
        return blog._id;
      }
  initBlogForm() {
    this.blogForm = this.fb.group({
      title: [''],
      content: [''],
      category: [''],
      subcategory1: [''],
      subcategory2: [''],
      subcategory3: [''],
      tags: this.fb.array([]),
    });
    this.addMoreTags(); // Initialize with one empty tag
  }

  get tags(): FormArray {
    return this.blogForm.get('tags') as FormArray;
  }

  addMoreTags() {
    this.tags.push(this.fb.control('')); // Add a new empty FormControl for a tag
  }

  removeTag(i: number) {
    this.tags.removeAt(i);
  }

  imageHandler() {
    const input = document.createElement('input');
    input.setAttribute('type', 'file');
    input.setAttribute('accept', 'image/*');
    input.click();

    input.onchange = () => {
      const files = input.files;
      if (files) {
        Array.from(files).forEach((file: File) => {
          this.selectedImages.push(file); // Store for later upload

          // Insert base64 preview temporarily
          const reader = new FileReader();
          reader.onload = () => {
            const range = this.quillEditor.getSelection(true);
            // this.quillEditor.insertEmbed(range.index, 'image', reader.result?.toString());
            this.quillEditor.insertEmbed(
              range.index,
              'image',
              reader.result?.toString(),
              'user'
            );
          };
          reader.readAsDataURL(file);
        });
      }
    };
  }

  onContentChanged(event: any) {
    // console.log('Editor content changed:', event.html);
    if(event.html){
    const imgSrc = [...event.html.matchAll(/<img[^>]+src="([^">]+)"/g)].map(match => match[1]);
    // console.log(this.editPostImageUrl);
    // console.log(imgSrc);
    this.editPostImageRemove = this.editPostImageUrl.filter((url) => !imgSrc.includes(url)) ;
    // console.log(this.editPostImageRemove);
    this.formData = new FormData();
    }

  
  }

  async onUpload() {
    const fileName = this.selectedFile.name;
    const fileType = this.selectedFile.type;

    // Step 1: Get pre-signed URL
    const response: any = await this.apiService.presignedUrl(fileName,fileType).toPromise();
    // const response: any = await this.http
    //   .post('http://localhost:5000/api/blog/generate-presigned-url', {
    //     fileName,
    //     fileType,
    //   })
    //   .toPromise();

    const uploadURL = response.uploadURL;
    // Step 2: Upload to S3
    await fetch(uploadURL, {
      method: 'PUT',
      body: this.selectedFile,
      headers: {
        'Content-Type': fileType,
      },
    });

  }

  async onSubmit() {
    const content = this.blogForm.value.content;
    const uploadedUrls: string[] = [];
    // Upload each image
    for (const file of this.selectedImages) {
      this.formData.append('file', file);
      try {
        const response: any = await this.apiService.presignedUrl(file.name,file.type).toPromise()
        // const response: any = await this.http
        //   .post('http://localhost:5000/api/blog/generate-presigned-url', {
        //     fileName: file.name,
        //     fileType: file.type,
        //   })
          // .toPromise();
        uploadedUrls.push(response.uploadURL);
        await fetch(response.uploadURL, {
          method: 'PUT',
          body: file,
          headers: { 'Content-Type': file.type },
        });
      } catch (error) {
        console.error('Upload failed:', error);
      }
    }
    // for (const pair of this.formData.entries()) {
    //   console.log(`${pair[0]}:`, pair[1]);
    // }

    // Replace base64 images with uploaded URLs
    let updatedContent = content;
    const base64Regex = /<img src="data:image\/[^;]+;base64[^"]+"/g;
    let i = 0;

    updatedContent = updatedContent.replace(base64Regex, () => {
      const url = uploadedUrls[i++];
      const cleanUrl = url.split('?')[0];
      // console.log('Clean URL:', cleanUrl);
      return `<img src="${cleanUrl}" /`;
    });

    // Final content ready to submit
    // console.log('Final content:', updatedContent);
    // You can now send updatedContent to your backend
    this.blogForm.patchValue({ content: updatedContent });

    // console.log('Blog Form Value:', updatedContent);
    // console.log(this.blogForm.getRawValue());

    if (!this.editBlogStatus) {
      this.addBlog(this.blogForm.value);
    } else {
      // console.log(updatedContent);
      this.updateBlog(this.blogForm.value);
    }
  }

  addBlog(data: any) {
    if (data.subcategory1) {
      data.category = data.subcategory1;
    }
    if (data.subcategory2) {
      data.category = data.subcategory2;
    }
    if (data.subcategory3) {
      data.category = data.subcategory3;
    }
    delete data.subcategory1;
    delete data.subcategory2;
    delete data.subcategory3;
    this.apiService.addBlog(data).subscribe(
      (response: any) => {
        console.log('Blog added successfully:', response);
        this.allBlogs.set(response);
        //this.allBlogs.update(arr => [...arr, response]); // Adds 4 to the array
        // Optionally reset the form or navigate to another page
        this.blogForm.reset();
        this.selectedImages = []; // Clear selected images
        this.hideBlogData.set(true)
        this.getAllBlog();

      },
      (error) => {
        console.error('Error adding blog:', error);
      }
    );
  }
  updateBlog(data: any) {
    const blogId = this.selectedBlog._id;
    // delete data.category;
    if (data.subcategory1) {
      data.category = data.subcategory1;
    }
    if (data.subcategory2) {
      data.category = data.subcategory2;
    }
    if (data.subcategory3) {
      data.category = data.subcategory3;
    }
    delete data.subcategory1;
    delete data.subcategory2;
    delete data.subcategory3;

    console.log(data);
    this.apiService.updateBlog(blogId, data).subscribe(
      (response: any) => {
        console.log('Blog updated successfully:', response);
        // Optionally reset the form or navigate to another page
       this.allBlogs.update(list => { 
        const updated = [...list];
        updated[this.selectedBlogIndex] = response;
        return updated;
       });
        this.editPostImageRemove.forEach((ele)=>{
         this.deleteImage({imageUrl : ele})
        })
        this.blogForm.reset();
        this.selectedImages = []; // Clear selected images
        this.editBlogStatus = false; // Reset edit status
        this.hideBlogData.set(true); // Hide blog data after update
        this.editPostImageRemove =[];
        this.editPostImageUrl =[];

      },
      (error) => {
        console.error('Error updating blog:', error);
      }
    );
  }
  deleteImage(data:any){
  
   this.apiService.deleteImage(data).subscribe(
        (res) => { 
        console.log(res)
          },(err) => {
            console.log(err)
          })
  }
  getCategories() {
    this.apiService.getCategories().subscribe(
      (response: any) => {
        this.categories.set(response.data);
      },
      (error) => {
        console.error('Error fetching categories:', error);
      }
    );
  }
  getSubCategories() {
    this.blogForm.controls['subcategory1'].setValue(''); // Reset subcategory2
    this.blogForm.controls['subcategory2'].setValue(''); // Reset subcategory2
    this.blogForm.controls['subcategory3'].setValue(''); // Reset subcategory3
    this.allSubCategories.set([]); // Reset subcategories
    this.allSubCategories_1.set([]); // Reset subcategories
    this.allSubCategories_2.set([]); // Reset subcategories
    const selectedId = this.blogForm.get('category')?.value;
    // console.log(selectedId);
    this.apiService.getAllSubCategory(selectedId).subscribe(
      (response: any) => {
        // console.log(response);
        this.allSubCategories.set(response.data[0].subcategory);

        // this.allSubCategories_1.set([]); // Reset subcategories
        // this.allSubCategories_2.set([]); // Reset subcategories

        // this.allSubCategories_1().length=0; // Reset subcategories
        // this.allSubCategories_2().length=0; // Reset subcategories
        // this.blogForm.controls['subcategory2'].setValue(''); // Reset subcategory2
        // this.blogForm.controls['subcategory3'].setValue(''); // Reset subcategory3
      },
      (error) => {
        console.error('Error fetching subcategories:', error);
      }
    );
  }

  getSubCategories1() {
    this.blogForm.controls['subcategory2'].setValue(''); // Reset subcategory2
    this.blogForm.controls['subcategory3'].setValue(''); // Reset subcategory3
    this.allSubCategories_1.set([]); // Reset subcategories
    this.allSubCategories_2.set([]); // Reset subcategories
    const selectedId = this.blogForm.get('subcategory1')?.value;
    this.apiService.getAllSubCategory(selectedId).subscribe(
      (response: any) => {
        this.allSubCategories_1.set(response.data[0].subcategory);
      },
      (error) => {
        console.error('Error fetching subcategories:', error);
      }
    );
  }

  getSubCategories2() {
    this.blogForm.controls['subcategory3'].setValue(''); // Reset subcategory3
    this.allSubCategories_2.set([]); // Reset subcategories
    const selectedId = this.blogForm.get('subcategory2')?.value;
    this.allSubCategories_2.set([]); // Reset subcategories
    this.apiService.getAllSubCategory(selectedId).subscribe(
      (response: any) => {
        this.allSubCategories_2.set(response.data[0].subcategory);
      },
      (error) => {
        console.error('Error fetching subcategories:', error);
      }
    );
  }


  editBlog(blog: any, i:number) {
    this.selectedBlogIndex = i
    this.selectedBlog = blog;
    this.hideBlogData.set(false);
    this.editBlogStatus = true;
    const htmlContent = blog.content;
    this.editPostImageUrl = [...htmlContent.matchAll(/<img[^>]+src="([^">]+)"/g)].map(match => match[1]);
    // console.log(this.editPostImageUrl);    
    const newBlogData = blog;
    if (blog.category) {
      this.setAllCategory(blog);
    }
    // Set scalar fields
    this.blogForm.patchValue({
      title: newBlogData.title,
      content: newBlogData.content,
    });

    // Set tags array
    const tagsArray = this.blogForm.get('tags') as FormArray;
    tagsArray.clear();
    newBlogData.tags.forEach((tag: any) => {
      tagsArray.push(this.fb.control(tag));
    });
  }
  setAllCategory(blog: any) {
    if (blog.category.parent) {
      this.apiService
        .getAllCategoryandSubCategoryOfCurrentBlog(blog.category._id)
        .subscribe(
          (res: any) => {
            if (res.data) {
              this.allParentAndSubCategories = res.data[0];
              if (this.allParentAndSubCategories) {
                if (this.allParentAndSubCategories.parentCategories) {
                  if (
                    this.allParentAndSubCategories.parentCategories.length > 0
                  ) {
                    this.blogForm.controls['category'].setValue(
                      this.allParentAndSubCategories.parentCategories[0]._id
                    );
                    if (this.allParentAndSubCategories.parentCategories[1]) {
                      this.getSubCategories();
                      this.blogForm.controls['subcategory1'].setValue(
                        this.allParentAndSubCategories.parentCategories[1]._id
                      );
                    }
                    if (this.allParentAndSubCategories.parentCategories[2]) {
                      this.getSubCategories1();
                      this.blogForm.controls['subcategory2'].setValue(
                        this.allParentAndSubCategories.parentCategories[2]._id
                      );
                    }
                    if (this.allParentAndSubCategories.parentCategories[3]) {
                      this.getSubCategories2();
                      this.blogForm.controls['subcategory3'].setValue(
                        this.allParentAndSubCategories.parentCategories[3]._id
                      );
                    }
                  }
                }
              } else {
                this.blogForm.controls['category'].setValue(blog.category._id);
              }
            }
          },
          (err: HttpErrorResponse) => {
            // this.toastr.error(err.error.message);
          }
        );
    } else {
      this.blogForm.controls['category'].setValue(blog.category._id);
    }
  }
  viewBlog(blog: any) {
    console.log('Viewing blog:', blog);
    // Implement view logic here, e.g., navigate to a detailed view page
    this.apiService.getBlogById(blog._id).subscribe(
      (response: any) => {
        console.log('Blog details:', response);
        // You can display the blog details in a modal or navigate to another page
      },
      (error) => {
        console.error('Error fetching blog details:', error);
      }
    );
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  deleteBlog(blog: any) {
     if (confirm('Are you sure you want to delete this item?')) {
    const imgSrc = [...blog.content.matchAll(/<img[^>]+src="([^">]+)"/g)].map(match => match[1]);
    // console.log(imgSrc);
    this.apiService.deleteBlog(blog._id).subscribe(
      (response: any) => {
        console.log('Blog deleted successfully:', response);
        // Optionally reset the form or navigate to another page
        this.blogForm.reset();
        this.selectedImages = []; // Clear selected images
        this.editBlogStatus = false; // Reset edit status
        this.hideBlogData.set(true); // Hide blog data after update
        imgSrc.forEach((ele:any)=>{
        this.deleteImage({imageUrl : ele})
        })
        this.allBlogs.update(list => list.filter((user:any) => user._id !== blog._id));
      },
      (error) => {
        console.error('Error deleting blog:', error);
      }
    );
  }}
  
}
