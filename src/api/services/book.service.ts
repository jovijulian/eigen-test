import bookRepository from '../repositories/book.repository';

class BookService {
    async getAllBooks() {
        return await bookRepository.findAllWithAvailableQty();
    }
}

export default new BookService();