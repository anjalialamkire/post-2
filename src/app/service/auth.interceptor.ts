import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private  _authService : AuthService
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this._authService.setLoadingStatus(true)
    const modifiedRef = request.clone({
      setHeaders :{
        "Auth" : "Token From Ls"
      }
    })
    return next.handle(modifiedRef)
           .pipe(
             finalize(() =>{
              this._authService.setLoadingStatus(false)
             })
           )
  }
}
