type ProductCardProps = {
  title: string;
  description: string;
};

export default function ProductCard({
  title,
  description,
}: ProductCardProps) {
  return (
    <div className="card">
      <h4
        style={{
          fontSize: "20px",
          fontWeight: 600,
          marginBottom: "12px",
        }}
      >
        {title}
      </h4>
      <p className="description">{description}</p>
    </div>
  );
}
