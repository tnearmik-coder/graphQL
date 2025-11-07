export const typeDefs = `
  type Book{
     id: ID
     title: String
     pages: Int
  }

  type Query{
     books: [Book]
     book(id: ID): Book
  }

  type Mutation{
     createBook(title: String!, pages: Int!): Book
     updateBook(id: ID!, title: String, pages: Int): Book
     deleteBook(id: ID!): Book
  }
`