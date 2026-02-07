import Comments from "../components/Comments";

const TicketDetails = ({ ticket }) => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{ticket.title}</h1>
      <p className="text-gray-600">{ticket.description}</p>

      {/* COMMENTS */}
      <Comments ticketId={ticket._id} />
    </div>
  );
};

export default TicketDetails;
