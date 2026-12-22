
function ResourceCard({ resource, onViewDetails }) {

    return (
        <div className="resource-card">

            <h3>{resource.title}</h3>

            <p>
                <strong>Category:</strong> {resource.category}
            </p>

            <p>{resource.description}</p>

            <button onClick={() => onViewDetails(resource)}>
                View Details
            </button>

        </div>
    );
}

export default ResourceCard;
