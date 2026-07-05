import { Component, input } from '@angular/core';
import { SymbolEnum } from '../../enums/symbol.enum';

@Component({
  selector: 'app-cell',
  imports: [],
  templateUrl: './cell.component.html',
  styleUrl: './cell.component.css',
})
export class CellComponent {
  symbol = input<SymbolEnum | null>(null);
  index = input<number>(0);
  winnerCells = input<number[] | null>(null);
  isDisabled = input<boolean>(false);

  protected readonly SymbolEnum = SymbolEnum;
}
