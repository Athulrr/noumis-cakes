const MenuCategory = ({ title, items }) => (
  <div className="mb-14">
    <h3 className="text-2xl font-semibold text-[#9CAF88] mb-6 border-b-2 border-[#9CAF88] inline-block pb-1">
      {title}
    </h3>
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex justify-between items-center bg-white shadow-sm rounded-lg p-3 hover:shadow-md transition"
        >
          <span>{item.name}</span>
          <span className="font-semibold text-[#9CAF88]">{item.price}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default MenuCategory;
