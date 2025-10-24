import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { loggedInUserId } from '../mock-data';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loggedInUserId$ = new BehaviorSubject<string>(loggedInUserId)

  getLoggedInUser(){
    return this.loggedInUserId$.asObservable();
  }
}
