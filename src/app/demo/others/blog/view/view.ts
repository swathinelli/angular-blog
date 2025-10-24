/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit ,inject} from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import { Api } from 'src/app/theme/shared/service/api.service';

@Component({
  selector: 'app-view',
  templateUrl: './view.html',
  styleUrl: './view.scss',

  imports: [CommonModule,RouterModule,ReactiveFormsModule,QuillModule],

})
export class View  implements OnInit {
blogData:any;
myid
     private apiService = inject(Api);
   private route = inject(ActivatedRoute);
  constructor() {
        this.myid = this.route.snapshot.paramMap.get('id');

   }
  ngOnInit(): void {
    this.viewBlog(this.myid);
  }

    viewBlog(blogId: any) {
    console.log('Viewing blog:', blogId);
    // Implement view logic here, e.g., navigate to a detailed view page
    this.apiService.getBlogById(blogId).subscribe(
      (response: any) => {
        console.log('Blog details:', response);
        this.blogData = response;
        // You can display the blog details in a modal or navigate to another page
      },
      (error) => {
        console.error('Error fetching blog details:', error);
      }
    );
  }
}
