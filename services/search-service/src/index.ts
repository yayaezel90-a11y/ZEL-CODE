export class SearchService {
  readonly description = 'Global search, workspace search, knowledge search, document search, memory search, and indexing.';

  async globalSearch() {
    return { service: 'search-service', action: 'globalSearch', status: 'planned' };
  }

  async indexRecord() {
    return { service: 'search-service', action: 'indexRecord', status: 'planned' };
  }

  async deleteFromIndex() {
    return { service: 'search-service', action: 'deleteFromIndex', status: 'planned' };
  }

  async vectorSearch() {
    return { service: 'search-service', action: 'vectorSearch', status: 'planned' };
  }

  async refreshEmbeddings() {
    return { service: 'search-service', action: 'refreshEmbeddings', status: 'planned' };
  }

}
