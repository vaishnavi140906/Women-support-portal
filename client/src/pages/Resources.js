
import { useState } from 'react';
import ResourceCard from '../components/ResourceCard';

function Resources({ resources, searchResources, filterResources, sortResources }) {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [selectedResource, setSelectedResource] = useState(null);

    // Search Resources
    const handleSearch = () => {
        setSelectedResource(null);
        searchResources(search);
    };

    // Filter Resources
    const handleFilter = (value) => {
        setCategory(value);
        setSelectedResource(null);

        if (value === "") {
            searchResources("");
        }
        else {
            filterResources(value);
        }
    };

    // Show All Resources
    const showAllResources = () => {
        setSearch("");
        setCategory("");
        setSelectedResource(null);
        searchResources("");
    };

    return (
        <div>

            <h1>Available Resources</h1>

            <p>Explore useful information and support resources for women.</p>

            <h3>Search Resources</h3>

            <input
                type="text"
                placeholder="Search resource..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <button onClick={handleSearch}>
                Search
            </button>

            <button onClick={showAllResources}>
                Show All
            </button>

            <h3>Filter by Category</h3>

            <select
                value={category}
                onChange={(event) => handleFilter(event.target.value)}
            >
                <option value="">All Categories</option>
                <option value="Legal Support">Women's Rights</option>
                <option value="Government Schemes">Government Schemes</option>
                <option value="Helplines">Helplines</option>
                <option value="Support Organizations">Support Organizations</option>
            </select>

            <button onClick={sortResources}>
                Sort by ID
            </button>

            <h3>Available Resources</h3>

            <div className="resource-container">

                {resources.length > 0 ? (

                    resources.map((resource) => (

                        <ResourceCard
                            key={resource._id}
                            resource={resource}
                            onViewDetails={setSelectedResource}
                        />

                    ))

                ) : (

                    <p>No resources found.</p>

                )}

            </div>

            {selectedResource && (

                <div className="resource-details">

                    <h2>Resource Details</h2>

                    <h3>{selectedResource.title}</h3>

                    <p>Category: {selectedResource.category}</p>

                    <p>Description: {selectedResource.description}</p>

                    <p>Contact Number: {selectedResource.contactNumber || "Not Available"}</p>

                    <p>Website: {selectedResource.websiteLink || "Not Available"}</p>

                    <p>
                        Date Added: {selectedResource.dateAdded
                            ? new Date(selectedResource.dateAdded).toLocaleDateString()
                            : "Not Available"}
                    </p>

                    <button onClick={() => setSelectedResource(null)}>
                        Close Details
                    </button>

                </div>

            )}

        </div>
    );
}

export default Resources;
