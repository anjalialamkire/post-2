import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
 @Input() postObj !: Ipost

  constructor(
    private _MatDialog : MatDialog,
    private _postService :PostService
  ) { }

  ngOnInit(): void {

  }

  onRemove(){
  let matConfig = new MatDialogConfig()
  matConfig.width = '400px'

  matConfig.data = `Are You Sure,You Want To Remove The Post With Id ${this.postObj.id}`

  let matRef = this._MatDialog.open(GetConfirmComponent,matConfig)
  matRef.afterClosed()
  .pipe(
    filter(res => res === true),
      switchMap(() =>{
           return this._postService.removePost(this.postObj.id)
      })
  )
  .subscribe({
    next: data =>{
      console.log(data);
      
     this._postService.setRemovePostId(this.postObj.id)
    }
  })

}

 onEdit(){
  this._postService.setEditPost(this.postObj)
 }

}
