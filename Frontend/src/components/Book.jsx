export const Book = ({ data }) => {
  return (
      <div className="card bg-base-100 w-80 my-5 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
        <figure>
          <img
            src={data.image}
            alt="image"
              className="w-full h-64 object-cover"
          />
        </figure>
        <div className="card-body border-t-2">
          <h2 className="card-title">
            {data.name}
            <div className="badge badge-secondary">{data.category}</div>
          </h2>
          <p>
            {data.description}
          </p>
            <div className="text-bold">{data.author}</div>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">${data.price}</div>
             <div className="badge badge-outline hover:bg-pink-500">Buy now</div>
          </div>
        </div>
      </div>
  );
};
