import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BookService, BookDto, bookTypeOptions,AuthorLookupDto } from '../proxy/books';
import { ListService, PagedResultDto, PermissionDirective } from '@abp/ng.core';
import { ModalComponent, ModalCloseDirective,  ConfirmationService, Confirmation } from '@abp/ng.theme.shared';
import { NgbDateNativeAdapter, NgbDateAdapter } from '@ng-bootstrap/ng-bootstrap';
import { PagedAndSortedResultRequestDto } from '@abp/ng.core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';


@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.scss'],
  standalone: true,
  providers: [ListService, { provide: NgbDateAdapter, useClass: NgbDateNativeAdapter }],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgxDatatableModule,
    ModalComponent,
    ModalCloseDirective,
    PermissionDirective,
    
  ],
})
export class BookComponent implements OnInit {
  book = { items: [], totalCount: 0 } as PagedResultDto<BookDto>;
  loading = false;

   selectedBook = {} as BookDto;

  isModalOpen = false;
  form!: FormGroup;            // Formu tutacak
  bookTypes = bookTypeOptions; // bookType listesini tutacak
  authors$!: Observable<AuthorLookupDto[]>;


  constructor(
    public readonly list: ListService, 
    private bookService: BookService, 
    private fb: FormBuilder,
    private confirmation: ConfirmationService 
  ) {
    this.authors$ = this.bookService.getAuthorLookup().pipe(map((r) => r.items ?? []));
  }

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.loading = true;

    const bookStreamCreator = (query: PagedAndSortedResultRequestDto) =>
  this.bookService.getList(query);

    this.list.hookToQuery(bookStreamCreator).subscribe((response) => {
      this.book = response;
      this.loading = false;
    });
    this.list.get();
  }
  delete(id: string) {
  this.confirmation.warn('::AreYouSureToDelete', '::AreYouSure').subscribe((status) => {
    if (status === Confirmation.Status.confirm) {
      this.bookService.delete(id).subscribe(() => this.list.get());
    }
  });
}
  createBook() {
    this.selectedBook = {} as BookDto;
    this.buildForm();
    this.isModalOpen = true;
  }
  editBook(id: string) {
    this.bookService.get(id).subscribe((book) => {
      this.selectedBook = book;
      this.buildForm();
      this.isModalOpen = true;
    });
  }

  buildForm() {
  this.form = this.fb.group({
    authorId: [this.selectedBook.authorId || null, Validators.required], // yeni eklendi
    name: [this.selectedBook.name || '', Validators.required],
    type: [this.selectedBook.type || null, Validators.required],
    publishDate: [
      this.selectedBook.publishDate ? new Date(this.selectedBook.publishDate) : null,
      Validators.required,
    ],
    price: [this.selectedBook.price || null, Validators.required],
  });
}

  save() {
    if (this.form.invalid) {
      return;
    }

     const request = this.selectedBook.id
      ? this.bookService.update(this.selectedBook.id, this.form.value)
      : this.bookService.create(this.form.value);

    request.subscribe(() => {
      this.isModalOpen = false;
      this.form.reset();
      this.list.get();
    });
  }


}





