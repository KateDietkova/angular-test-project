import { Injectable } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Injectable({
  providedIn: 'root',
})
export class ListService<T> {
  dataSource = new MatTableDataSource<T>();

  set data(data: T[] | null) {
    this.dataSource.data = data ?? [];
  }

  connectPaginator(paginator: MatPaginator) {
    this.dataSource.paginator = paginator;
  }

  connectSort(sort: MatSort) {
    this.dataSource.sort = sort;
  }
}
