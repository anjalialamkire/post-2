import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

postArr :Array<Ipost> =[]
  
  constructor(
    private _postService : PostService
  ) { }

  ngOnInit(): void {
    this.getpost()
    this.getRemovePost()
    this.getUpdatePost()
     this.getAddPost()

  }
     
  getUpdatePost(){
    this._postService.updatePostObs$
    .subscribe(post =>{
      let getIndex = this.postArr.findIndex(p => p.id === post.id)
      this.postArr[getIndex]= post
    })
  }

  getRemovePost(){
    this._postService.removePostObs$
  .subscribe(id =>{
    let getIndex = this.postArr.findIndex(p =>p.id === id)
    this.postArr.splice(getIndex,1)
  })
  }

  getAddPost(){
    this._postService.newPostObj$
    .subscribe({
      next: (newPost) => {
        this.postArr.unshift(newPost);  
      }
    })
  }
  

  getpost(){
    this._postService.fetchPost()
    .subscribe(data =>{
      this.postArr= data
    })
  }

}
