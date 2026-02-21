import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from './service/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'post-2';
  isLoading !: boolean

  private _authService = inject(AuthService)

  ngOnInit() :void {
    this._authService.isLoadingObs$
    .subscribe(status =>{
      this.isLoading = status
    })

  }
}
