import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  postForm !: FormGroup
isinEditMode : boolean = false
  userIdArr : Array<number>=[1,2,3,4,5,6,7,8,9,10]
  editId !: string

  constructor(
    private _PostService : PostService
  ) { }

  ngOnInit(): void {
    this.createPostForm()
    this.patchData()
  }

  patchData(){
  this._PostService.editPostObs$
  .subscribe(data =>{
    this.isinEditMode = true
    this.editId = data.id
    this.postForm.patchValue(data)
    
  })
 }
  

  createPostForm(){
    this.postForm = new FormGroup({
      title: new FormControl(null,[Validators.required]),
      body: new FormControl(null,[Validators.required]),
      userId: new FormControl(null,[Validators.required])
    })
  }

    onAddPost(){
    if(this.postForm.valid){
      let post = this.postForm.value
      this._PostService.createPost(post)
      .subscribe({
        next : res =>{
          this.postForm.reset()
          this._PostService.setNewPost({...post,id : res.name})
        },
        error : err =>{
          console.log(err);
          
        }
      })
    }
  }
  
  onUpdate(){
    if(this.postForm.valid){
      let UPDATED_POST :Ipost = {...this.postForm.value,id : this.editId}
      this._PostService.updatePost(UPDATED_POST)
      .subscribe({
        next : data =>{
          this.postForm.reset()
          this._PostService.setUpdatePost(data)
        },
        error : err =>{
          console.log(err);
          
        }
      })
      
    }
  }

}
