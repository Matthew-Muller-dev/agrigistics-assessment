import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { CardPadding } from '../../enums';

@Component({
  selector: 'app-card',
  imports: [
    NgClass
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent { 
  hasBorder = input(true);
  hasRadius = input(true);
  isTransparent = input(false);
  cardPadding = input<CardPadding>(CardPadding.regular);
  fillParentHeight = input(false);

  public readonly cardPaddings = CardPadding;
}
