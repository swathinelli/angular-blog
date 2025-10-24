/* eslint-disable @typescript-eslint/no-explicit-any */
// angular import
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// project import

import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Api } from 'src/app/theme/shared/service/api.service';


interface CategoryModal {
  _id: string;
  name: string;
  id: string;
  subcategory: any;
  type: string;
  parent?: any;
}
@Component({
  selector: 'app-category-page',
  imports: [CommonModule,ReactiveFormsModule],
  providers:[Api],
  templateUrl: './category-page.component.html',
  styleUrls: ['./category-page.component.scss'],
 
})
export class CategoryPageComponent implements OnInit {
  categories = signal<CategoryModal[]>([]);
  categoryForm!: FormGroup;
  errorMessage = signal('');
  enableCategoryForm = signal(false);
  isEditing = signal(false);
  //selectedCategory = signal<CategoryModal>(null);
  selectedCategory = signal<Partial<CategoryModal>>({});
  editSubCategory = signal(false);
  breadcrumArray: any[] = [];
  activebreadcrum = signal(false);
  isEmptySubCateg = signal(false);
  categoryiesNameArray = signal<CategoryModal[]>([]);
  categoryTypeArray = [
    'Category',
    'Sub Category 1',
    'Sub Category 2',
    'Sub Category 3',
    'Sub Category 4',
    'Sub Category 5',
    'Sub Category 6'
  ];
  categoryData:any = {};
  categoryIndex:any = 0;
  categoryLastLevel= signal(false);
  categoryFirstLevel= signal(true);
  parentId = signal('0');
   private apiService = inject(Api);
   private fb = inject(FormBuilder);

  constructor(

  ) {}
  editCategory(category: CategoryModal) {
    this.selectedCategory.set(category);
    console.log('Selected category for editing:', this.selectedCategory());
    if (
      this.categoryTypeArray[this.categoryIndex] != 'Category'
    ) {
      this.editSubCategory.set(true);
    }
    this.isEditing.set(true);
    this.enableCategoryForm.set(true);
    this.categoryForm.patchValue({
      name: category.name,
    });
  }
  toggleAddCategory() {

    if(this.categoryTypeArray[this.categoryIndex] != 'Category'){

      

      this.editSubCategory.set(true);
      
    
    }
this.enableCategoryForm.set(true);

 this.categoryForm.reset();
   

  }
toggleClose(){


this.enableCategoryForm.set(false);
 this.editSubCategory.set(false);
 this.isEditing.set(false);
  this.categoryForm.reset();





}
  ngOnInit(): void {
    this.getCategories();
    this.initCategory();
   
   //console.log('Initial Category Data:', this.categoryData);
  }

   
  initCategory() {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
    });
  }

  submit() {
    if (this.categoryForm.valid) {
      if (this.isEditing()) {
        this.onEditCategory(this.categoryForm.value);
      } else {
        this.onAddItem();
      }
    } else {
      this.errorMessage.set('Please fill in all required fields.');
    }
  }

  onEditCategory(category: CategoryModal) {
    this.apiService
      .onEditCategory(this.selectedCategory()._id, category)
      .subscribe(
        (response: any) => {
          console.log(response);
          this.errorMessage.set('');
          this.categories.set(
            this.categories().map((cat) =>
              cat._id === this.selectedCategory()._id ? response.data : cat
            )
          );
          //this.categoryData[this.categoryTypeArray[this.categoryIndex]].push(this.categories());
          this.categoryData[this.categoryTypeArray[this.categoryIndex]]=[...this.categories()];
          this.isEditing.set(false);
          this.enableCategoryForm.set(false);
          console.log("Edited ==>",this.categoryData)
        },
        (error) => {
          this.errorMessage.set(error.error.message);
          console.log('Category error:', this.errorMessage());
          console.error('Category error:', error.error.message);
        }
      );
      
  }

  onDeleteCategory(id: any) {
    console.log('Delete category with ID:', id);
    this.apiService.deleteCategory(id).subscribe(
      (response: any) => {
        console.log(response);
        this.errorMessage.set('');
        this.categories.set(
          this.categories().filter((category) => category._id !== id)

        );
       // this.categoryData[this.categoryTypeArray[this.categoryIndex]].push(this.categories());
      this.categoryData[this.categoryTypeArray[this.categoryIndex]]=[...this.categories()];
       console.log("deleted ==>",this.categoryData)
      },
      (error) => {
        this.errorMessage.set(error.error.message);
        console.log('Category error:', this.errorMessage());
        console.error('Category error:', error.error.message);
      }
    );
  }

  onAddItem() {
  
    if((this.categoryTypeArray[this.categoryIndex] != "Category")) {
      this.categoryForm.value.type = 'subcategory';
      this.categoryForm.value.parent = this.parentId();
       
    } else {
      this.categoryForm.value.type = 'category';
    }
    
    const params = this.categoryForm.value;
    console.log(params);
    this.apiService.addCategory(params).subscribe(
      (response: any) => {
        console.log(response);
        this.errorMessage.set('');
        this.categories.set([...this.categories(), response.data]);
        this.enableCategoryForm.set(!this.enableCategoryForm()); // Hide the form after fetching categories
        
        this.categoryForm.reset();
        //this.categoryData.[this.categoryTypeArray[this.categoryIndex]]=[...(this.categoryData.[this.categoryTypeArray[this.categoryIndex]]),...this.categories()]
        //this.categoryData[this.categoryTypeArray[this.categoryIndex]].push(this.categories);
         this.categoryData[this.categoryTypeArray[this.categoryIndex]]=[...this.categories()];
         console.log("added ==>",this.categoryData)

      },
      (error) => {
        this.errorMessage.set(error.error.message);
        console.log('Category error:', this.errorMessage());
        console.error('Category error:', error.error.message);
      }
    );
  }
  getCategories() {
    // this.breadcrumArray = [];
    // this.activebreadcrum.set(false);
    this.apiService.getCategories().subscribe(
      (response: any) => {
        this.categories.set(response.data as CategoryModal[]);
        this.categoryData[this.categoryTypeArray[this.categoryIndex]] = [];
   
    this.categoryData[this.categoryTypeArray[this.categoryIndex]].push(response.data as CategoryModal[]);
    
    console.log(this.categoryData)
    
    //localStorage.setItem('userData', JSON.stringify(this.categoryData));

      },
      (error) => {
        console.error('Error fetching categories:', error);
      }
    );
  }

  getAllSubcategory(category:any) {
   
    this.categoryiesNameArray.set([...this.categoryiesNameArray(),category]);
   
    console.log("category Names ==>",this.categoryiesNameArray());
    this.parentId.set(category._id);
    this.categoryFirstLevel.set(false);
   
    this.apiService.getAllSubcategory(category._id).subscribe((res: any) => {

      this.categories.set([]);
      this.categories.set(res.data as CategoryModal[]);
      
      console.log(res.data.length+" <===== response lengt")
//    if(res.data.length!=0){
// this.categoryData[this.categoryTypeArray[++this.categoryIndex]] = res.data as CategoryModal[];
//    }else{
// this.isEmptySubCateg.set(true);

//    }
   
    this.categoryData[this.categoryTypeArray[++this.categoryIndex]] = res.data as CategoryModal[];
   
      console.log('Subcategories:', this.categoryData);
      

    });
    // if(this.categoryTypeArray[this.categoryIndex] == "Sub Category 3") {
    //   this.categoryLastLevel.set(true);
    // }

  }



backtracking(index:any) {
  console.log('Backtracking...');
  console.log('Categories Index ===>',index);
  //this.categoryiesNameArray.set
  const start = index;
//const length = this.categoryiesNameArray().length;

this.categoryiesNameArray.set(
  this.categoryiesNameArray().filter((_, index) => index < start)
);

//  const indicesToRemove = [1, this.categoryiesNameArray.length];
// this.categoryiesNameArray.set(this.categoryiesNameArray().filter((category) => category._id !== id));
// this.categoryiesNameArray.set(this.categoryiesNameArray().slice(0, -1) as CategoryModal[]);
    console.log("category Names ==>",this.categoryiesNameArray());
    console.log("Category Index called: " + this.categoryIndex);
    console.log("Category level called :",this.categoryTypeArray[this.categoryIndex])
    //console.log('Subcategories Data===>:', this.categoryData[this.categoryTypeArray[(this.categoryIndex-1)]]);
 

if (this.categoryTypeArray[this.categoryIndex - 1] == 'Category' || index == 0) {
  this.categoryFirstLevel.set(true);
   this.categoryIndex=0;
   this.categoryData={};
  this.getCategories();
this.categoryiesNameArray.set([]);
 
   console.log("Category level Now :",this.categoryTypeArray[this.categoryIndex - 1])
     console.log("Category Index Now: " + this.categoryIndex);
  // this.categories.set([]); // clear first

  //  this.categories.set(this.categoryData[this.categoryTypeArray[--this.categoryIndex]]);
  // console.log("category value",this.categories())
}else {
  this.categories.set([]);

  //console.log(--this.categoryIndex);
  this.categoryIndex = index;
  this.categories.set(this.categoryData[this.categoryTypeArray[this.categoryIndex]]);
 console.log("Category level Now :",this.categoryTypeArray[this.categoryIndex])
  console.log("Category Index Now: " + this.categoryIndex);
  }
}

}
