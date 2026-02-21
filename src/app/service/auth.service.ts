import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

private isLoadinSub$ :BehaviorSubject <boolean>= new BehaviorSubject(false)

isLoadingObs$ :Observable<boolean> = this.isLoadinSub$.asObservable()

  constructor() { }

  setLoadingStatus(status:boolean){
    this.isLoadinSub$.next(status)
  }
}
