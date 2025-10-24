import { Component, computed, inject, signal } from '@angular/core';
import { DashboardService } from '../../services';
import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { CardComponent, SearchInputComponent } from '@shared/components';
import { rxResource } from '@angular/core/rxjs-interop';
import { TableSearchSort } from '@core/interface';
import { SortOrder } from '@core/enums';
import { UserEarnings } from '../../interfaces';
import { TableSortDirectionPipe } from '@shared/pipes';
import { CardPadding } from '@shared/enums';

@Component({
  selector: 'app-dashboard',
  imports: [
    CardComponent,
    SearchInputComponent,
    TableSortDirectionPipe,
    NgTemplateOutlet,
    DecimalPipe
],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent { 
  private readonly dashboardService = inject(DashboardService);

  private searchColumns: (keyof UserEarnings)[] = ['name', 'description', 'type'];

  searchSortRequest = signal<TableSearchSort>({
    searchText: '',
    searchColumns: this.searchColumns,
    sortOrder: SortOrder.desc,
    sortColumn: 'name',
  })

  public readonly cardPaddings = CardPadding;

  dashboardResource = rxResource({
    stream: () => this.dashboardService.getUserDashboard()
  })

  earningsData = computed(() => {
    return this.dashboardResource.value()?.earnings || null;
  })

  earningsTableData = computed(() => {
    let earnings = this.earningsData();
    const searchSort = this.searchSortRequest();

    if(!earnings){
      return null;
    }

    if(searchSort.searchText){
      earnings = earnings.filter((earning) => 
        searchSort.searchColumns.some((column) =>
          earning[column as keyof UserEarnings]!.toString().toLowerCase().includes(searchSort.searchText!.toLowerCase())
        )
      )
    }

    if(searchSort.sortOrder !== SortOrder.none){
      earnings = [...earnings].sort((a, b) => {
        const aValue = a[searchSort.sortColumn  as keyof UserEarnings]!;
        const bValue = b[searchSort.sortColumn as keyof UserEarnings]!;

        if(aValue < bValue){
          return searchSort.sortOrder === SortOrder.asc ? -1 : 1;
        }
        if(aValue > bValue){
          return searchSort.sortOrder === SortOrder.asc ? 1 : -1;
        }
        return 0;
      })
    }

    return earnings;
  })
  
  onSort(column: keyof UserEarnings){
    const nextSortOrder = {
      [SortOrder.asc]: SortOrder.desc,
      [SortOrder.desc]: SortOrder.none,
      [SortOrder.none]: SortOrder.asc,
    };

    this.searchSortRequest.update((current) => {
      let sorderOrder = SortOrder.asc;
      if(current.sortColumn === column){
        sorderOrder = nextSortOrder[current.sortOrder];
      }

      return ({
        ...current,
        sortColumn: column,
        sortOrder: sorderOrder
      })
    })
  }

  onSearch(text: string){
    this.searchSortRequest.update((current) => ({
      ...current,
      searchText: text
    }))
  }
}
