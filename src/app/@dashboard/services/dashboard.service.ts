import { inject, Injectable } from '@angular/core';
import { userDashboardsData } from '../mock-data/user-dashboards-data';
import { map, Observable } from 'rxjs';
import { UserDashboard } from '../interfaces';
import { AuthService } from '@core/services';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private readonly authService = inject(AuthService);

  getUserDashboard(): Observable<UserDashboard | undefined>{
    return this.authService.getLoggedInUser().pipe(
      map((id) => userDashboardsData.find(user => user.id == id)),
    )
  }
}
