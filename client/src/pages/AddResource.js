
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddResource({ addResource }) {

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();

        const newResource = {
            title: title,
            category: category,
            description: description,
            contactNumber: contactNumber,
            websiteLink: websiteLink
        };

        try {
            await addResource(newResource);

            alert("Resource added successfully!");

            navigate("/dashboard");
        }
        catch (error) {
            console.log(error);
            alert("Unable to add resource");
        }
    };

    return (
        <div className="add-resource">

            <h1>Add New Resource</h1>

            <p>Enter the details of the women's support resource.</p>

            <form onSubmit={handleSubmit}>

                <label>Resource Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    required
                />

                <label>Category</label>
                <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Rights">Women's Rights</option>
                    <option value="Scheme">Government Schemes</option>
                    <option value="Helpline">Helplines</option>
                    <option value="Organization">Support Organizations</option>
                </select>

                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    required
                />

                <label>Contact Number</label>
                <input
                    type="text"
                    value={contactNumber}
                    onChange={(event) => setContactNumber(event.target.value)}
                />

                <label>Website Link</label>
                <input
                    type="text"
                    value={websiteLink}
                    onChange={(event) => setWebsiteLink(event.target.value)}
                />

                <button type="submit">Add Resource</button>

                <button type="button" onClick={() => navigate("/dashboard")}>
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default AddResource;
