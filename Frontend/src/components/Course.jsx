import list from "../assets/List.json"
import { Book } from "./Book";

export function Course() {
  return (
    <div className="max-w-screen-2xl mx-auto md:px-20 px-4 py-3 my-20">
      <div className="justify-center text-center mb-5">
        <h1 className="text-bold text-3xl text-red-200">Courses</h1>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        {list.map((book) => (
          <Book key={book.id} data={book} />
        ))}
      </div>

    </div>
  )
}
