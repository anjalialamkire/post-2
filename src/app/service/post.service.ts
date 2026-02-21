import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost, IpostRes } from '../model/post';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  BASE_URL:string = environment.BASE_URL
  POST_URL : string =`${this.BASE_URL}/post.json`

  private NewPostSub$ : Subject <Ipost> = new Subject<Ipost>()
   private removePostSub$ : Subject <string> = new Subject<string>()
   private editPostSub$:Subject<Ipost> = new Subject<Ipost>()
   private updatePostSub$ : Subject<Ipost> = new Subject<Ipost>()

   newPostObj$ : Observable<Ipost> = this.NewPostSub$.asObservable()
   removePostObs$ : Observable<string>=this.removePostSub$.asObservable()
   editPostObs$ : Observable<Ipost> = this.editPostSub$.asObservable()
   updatePostObs$ : Observable<Ipost> = this.updatePostSub$.asObservable()

  constructor(
      private _htttp :HttpClient

  ) { }

  setUpdatePost(post:Ipost){
    this.updatePostSub$.next(post)
  }

  setEditPost(post : Ipost){
     this.editPostSub$.next(post)
  }

  setRemovePostId(id:string){
    this.removePostSub$.next(id)
  }
  
 setNewPost(post :Ipost){
  this.NewPostSub$.next(post)
 }

  fetchPost(){
    return this._htttp.get<any>(this.POST_URL)
         .pipe(
          map(obj =>{
           let postArr : Array<Ipost> = [];
           for (const key in obj) {
            postArr.unshift({...obj[key],id:key})
           }
           return postArr
          })
         )
  }

  createPost(postObj :Ipost):Observable<IpostRes>{
    return this._htttp.post<any>(this.POST_URL,postObj)
  }

  updatePost(updatePost :Ipost){
    let UPDATE_URL :string = `${this.BASE_URL}/posts/${updatePost.id}.json`
    return this._htttp.patch<Ipost>(UPDATE_URL,updatePost)
  }


  removePost(id : string){
  let Remove_url : string = `${this.BASE_URL}/post/${id}.json`

    return this._htttp.delete(Remove_url)
  
  }
}
