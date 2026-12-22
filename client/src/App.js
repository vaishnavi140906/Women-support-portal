
import './App.css';

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';
import { useState, useEffect } from "react";

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Resources from './pages/Resources';
import AddResource from './pages/AddResource';
import EditResource from './pages/EditResource';

import {
    checkStatus,
    adminLogin,
    addResourceToDB,
    fetchAllResources,
    fetchResourceByID,
    deleteResourceFromDB,
    updateResourceInDB,
    searchResources,
    filterResourcesByCategory,
    fetchResourceStats,
    sortResources,
    getAuthToken,
    clearAuthToken,
    verifyAdminToken
} from './services/service';

function ProtectedRoute({ admin, authChecked, children }) {

    if (!authChecked) {
        return null;
    }

    if (!admin) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function App() {

    const [resources, setResources] = useState([]);
    const [stats, setStats] = useState([]);
    const [admin, setAdmin] = useState(null);
    const [authChecked, setAuthChecked] = useState(false);

    // Load data when the application starts
    useEffect(() => {
        doCheckServerStatus();
        doLoadResources();
        doLoadStats();
        doCheckAuthentication();
    }, []);

    // Verify stored admin authentication
    const doCheckAuthentication = async () => {
        if (!getAuthToken()) {
            setAuthChecked(true);
            return;
        }

        try {
            const result = await verifyAdminToken();
            setAdmin(result.data.admin);
        }
        catch (error) {
            clearAuthToken();
            setAdmin(null);
        }
        finally {
            setAuthChecked(true);
        }
    };

    // Check Server Status
    const doCheckServerStatus = async () => {
        const result = await checkStatus();
        console.log(result.data);
    };

    // Fetch All Resources
    const doLoadResources = async () => {
        const result = await fetchAllResources();
        setResources(result.data);
    };

    // Fetch Resource Statistics
    const doLoadStats = async () => {
        const result = await fetchResourceStats();
        setStats(result.data);
    };

    // Admin Login
    const doAdminLogin = async (adminDetails) => {
        const result = await adminLogin(adminDetails);
        setAdmin(result.data.admin);
        return result.data;
    };

    // Add Resource
    const addResource = async (newResource) => {
        const result = await addResourceToDB(newResource);

        setResources([...resources, result.data]);
        doLoadStats();

        return result.data;
    };

    // Delete Resource
    const deleteResource = async (id) => {
        await deleteResourceFromDB(id);

        const updatedResources = resources.filter(
            resource => resource._id !== id
        );

        setResources(updatedResources);
        doLoadStats();
    };

    // Update Resource
    const updateResource = async (id, updatedResource) => {
        const result = await updateResourceInDB(id, updatedResource);

        await doLoadResources();
        doLoadStats();

        return result.data;
    };

    // Search Resources
    const doSearchResources = async (search) => {
        const result = await searchResources(search);
        setResources(result.data);
    };

    // Filter Resources by Category
    const doFilterResources = async (category) => {
        const result = await filterResourcesByCategory(category);
        setResources(result.data);
    };

    // Sort Resources
    const doSortResources = async () => {
        const result = await sortResources();
        setResources(result.data);
    };

    // Admin Logout
    const doLogout = () => {
        clearAuthToken();
        setAdmin(null);
    };

    return (
        <div className="App">

            <BrowserRouter>

                <Navbar />

                <Routes>

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/resources"
                        element={
                            <Resources
                                resources={resources}
                                searchResources={doSearchResources}
                                filterResources={doFilterResources}
                                sortResources={doSortResources}
                            />
                        }
                    />

                    <Route
                        path="/login"
                        element={
                            <Login
                                onLogin={doAdminLogin}
                            />
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute
                                admin={admin}
                                authChecked={authChecked}
                            >
                                <Dashboard
                                    resources={resources}
                                    stats={stats}
                                    deleteResource={deleteResource}
                                    admin={admin}
                                    logout={doLogout}
                                />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/addresource"
                        element={
                            <ProtectedRoute
                                admin={admin}
                                authChecked={authChecked}
                            >
                                <AddResource
                                    addResource={addResource}
                                />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/editresource/:id"
                        element={
                            <ProtectedRoute
                                admin={admin}
                                authChecked={authChecked}
                            >
                                <EditResource
                                     fetchResourceByID={fetchResourceByID}
                                     updateResource={updateResource}
                                />
                            </ProtectedRoute>
                        }
                    />

                </Routes>

                <Footer />

            </BrowserRouter>

        </div>
    );
}

export default App;
