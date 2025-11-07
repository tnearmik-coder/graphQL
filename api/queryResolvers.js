import Books from "../models/Books.js";

export const resolvers = {
     Query: {
        books: async () => await Books.find(),
        book: async (__, {id}) => await Books.findById(id)
     },

     Mutation: {
        createBook: async (_, {title, pages}) => {
            const book = await Books.create({title,pages})
            await book.save()
            return book
        },
        updateBook: async (_, {id,title,pages}) => {
            const book = await Books.findById(id)
            if(!book){
                return "Book not found"
            }

            book.title = title
            book.pages = pages

            await book.save()
            return book
        },
        deleteBook: async (_, {id}) => {
           const book = await Books.findByIdAndDelete(id)
            if(!book){
                return "Book not found"
            }
            return book
        }
     }
} 