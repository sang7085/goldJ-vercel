export class PaginationMeta {
  page: number;
  total: number;
  itemsPerPage: number;
  pagingLimit: number;
}

export class PaginatedResponse<T> {
  items: T[];
  pagination: PaginationMeta;
}
