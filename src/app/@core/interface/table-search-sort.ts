import { SortOrder } from "../enums";

export interface TableSearchSort {
    searchText: string | null,
    searchColumns: string[],
    sortOrder: SortOrder,
    sortColumn: string,
}