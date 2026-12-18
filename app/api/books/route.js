import books from "@/data/books";

export async function GET(request) {
  const genre = request.nextUrl.searchParams.get("genre");
  const result = genre
    ? books.filter(
        (book) => book.category.toLowerCase() === genre.toLowerCase()
      )
    : books;
  return Response.json(result);
}