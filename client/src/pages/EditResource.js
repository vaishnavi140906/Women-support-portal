
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditResource({ fetchResourceByID, updateResource }) {

    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [contactNumber, setContactNumber] = useState("");
    const [websiteLink, setWebsiteLink] = useState("");

    // Fetch Resource by ID
    useEffect(() => {

        const doLoadResource = async () => {
            try {
                const result = await fetchResourceByID(id);

                setTitle(result.data.title || "");
                setCategory(result.data.category || "");
                setDescription(result.data.description || "");
                setContactNumber(result.data.contactNumber || "");
                setWebsiteLink(result.data.websiteLink || "");
            }
            catch (error) {
                console.log(error);
                alert("Unable to fetch resource");
            }
        };

        doLoadResource();

    }, [id, fetchResourceByID]);

    // Update Resource
    const handleSubmit = async (event) => {
        event.preventDefault();

        const updatedResource = {
            title: title,
            category: category,
            description: description,
            contactNumber: contactNumber,
            websiteLink: websiteLink
        };

        try {
            await updateResource(id, updatedResource);

            alert("Resource updated successfully");

            navigate("/dashboard");
        }
        catch (error) {
            console.log(error);
            alert("Unable to update resource");
        }
    };

    return (
        <div className="edit-resource">

            <h1>Edit Resource</h1>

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

                <button type="submit">
                    Update Resource
                </button>

            </form>

        </div>
    );
}

export default EditResource;
