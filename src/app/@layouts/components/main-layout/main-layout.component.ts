import { Component, inject } from '@angular/core';
import { CardComponent} from '@shared/components';
import { LayoutService } from '../../services';
import { NgTemplateOutlet, SlicePipe } from '@angular/common';
import { CardPadding } from '@shared/enums';

@Component({
  selector: 'app-main-layout',
  imports: [
    CardComponent,
    SlicePipe,
    NgTemplateOutlet,
],
  templateUrl: `./main-layout.component.html`,
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent { 
  private readonly layoutService = inject(LayoutService);

  menuItems = this.layoutService.getMenuItems();
  secondaryMenuItems = this.layoutService.getSecondaryMenuItems();

  public readonly cardPaddings = CardPadding;
}
