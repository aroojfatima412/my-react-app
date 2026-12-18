import MemberCard from "../components/MemberCard";

function TeamPage() {
  const members = [
    {
      id: 1,
      name: "Ali",
      role: "Developer",
      photo: "👨‍💻",
      description: "Creates websites.",
    },
    {
      id: 2,
      name: "Ayesha",
      role: "Designer",
      photo: "👩‍🎨",
      description: "Designs websites.",
    },
    {
      id: 3,
      name: "Ahmed",
      role: "Programmer",
      photo: "👨‍💻",
      description: "Writes code.",
    },
    {
      id: 4,
      name: "Sara",
      role: "Manager",
      photo: "👩‍💼",
      description: "Manages projects.",
    },
    {
      id: 5,
      name: "Usman",
      role: "Developer",
      photo: "👨‍💻",
      description: "Builds applications.",
    },
    {
      id: 6,
      name: "Fatima",
      role: "Designer",
      photo: "👩‍🎨",
      description: "Creates graphics.",
    },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center text-success mb-4">Our Team Members</h2>

      <div className="row">
        {members.map((member) => (
          <div className="col-md-4 mb-4" key={member.id}>
            <MemberCard
              name={member.name}
              role={member.role}
              photo={member.photo}
              description={member.description}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeamPage;
