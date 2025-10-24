import { Pipe, type PipeTransform } from '@angular/core';
import { SortOrder } from '@core/enums';
import { TableSearchSort } from '@core/interface';

@Pipe({
  name: 'tableSortDirection',
})
export class TableSortDirectionPipe implements PipeTransform {

  transform(sortSearchRequest: TableSearchSort, column: string): string {
    if(column !== sortSearchRequest.sortColumn || sortSearchRequest.sortOrder === SortOrder.none){
      return '';
    }

    if(sortSearchRequest.sortOrder === SortOrder.desc){
      return 'south'
    }

    return 'north';
  }

}
