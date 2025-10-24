import { Injectable, signal } from '@angular/core';
import { defaultMenuItems, defaultSecondaryMenuItems } from '../constants';
import { MenuItem } from '@layouts/interfaces';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  //service made for in case we want to be able to manipulate the menu items dynamically in the future
  private mainMenu = signal<MenuItem[]>(defaultMenuItems);
  private secondaryMenu = signal<MenuItem[]>(defaultSecondaryMenuItems);

  setMenuItems(items: MenuItem[]) {
    this.mainMenu.set(items);
  }

  setSecondaryMenuItems(items: MenuItem[]) {
    this.secondaryMenu.set(items);
  }

  getMenuItems() {
    return this.mainMenu.asReadonly();
  }

  getSecondaryMenuItems() {
    return this.secondaryMenu.asReadonly();
  }
}
