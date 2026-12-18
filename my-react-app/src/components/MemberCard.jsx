function MemberCard({ name, role, photo, description }) {
  return (
    <div className="card shadow text-center h-100">
      <div className="card-body">
        <h1>{photo}</h1>

        <h4>{name}</h4> 

        <h6 className="text-success">{role}</h6>

        <p>{description}</p>
      </div>
    </div>
  );
}

export default MemberCard;
