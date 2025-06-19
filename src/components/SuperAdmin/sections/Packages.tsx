  "use client";
 import React, { useEffect, useState } from "react";
 
 const Packages = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newPackage, setNewPackage] = useState({
        name: '',
        pages: '',
        replies: '',
        negativeReply: false,
    });
    const [error, setError] = useState('');
    const [packages, setPackages] = useState([
    { id: 'pkg1',   name: 'Silver', pages: 10, replies: 50, negativeReply: true },
    { id: 'pkg2', name: 'Gold', pages: 25, replies: 150, negativeReply: true },
    { id: 'pkg3', name: 'Platinum', pages: 100, replies: 500, negativeReply: false },
  ]);
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setNewPackage(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSave = () => {
        if (!newPackage.name || !newPackage.pages || !newPackage.replies) {
            setError('Package Name, No. of Pages, and No. of Replies are required.');
            setTimeout(() => setError(''), 3000);
            return;
        }
        setError('');
        const newEntry = {
            id: `pkg${Date.now()}`,
            ...newPackage,
            pages: parseInt(newPackage.pages, 10),
            replies: parseInt(newPackage.replies, 10),
        };
        setPackages(prev => [newEntry, ...prev]);
        setNewPackage({ name: '', pages: '', replies: '', negativeReply: false });
        setIsModalOpen(false); // Close modal on save
    };

    const handleDelete = (idToDelete) => {
        setPackages(prevPackages => prevPackages.filter(pkg => pkg.id !== idToDelete));
    };

    const getPackageColor = (name) => {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('gold')) return 'from-amber-400 to-yellow-500';
        if (lowerName.includes('silver')) return 'from-slate-400 to-gray-500';
        if (lowerName.includes('platinum')) return 'from-cyan-300 to-blue-400';
        return 'from-purple-500 to-indigo-600';
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Manage Subscription Packages</h2>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center transition-transform transform hover:scale-105"
                >
                   <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                    Create New Package
                </button>
            </div>

            {/* List of existing packages */}
            <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center">
                <svg className="w-6 h-6 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                Existing Packages
            </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {packages.length > 0 ? packages.map(pkg => (
                    <div key={pkg.id} className="relative p-5 bg-white border rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out overflow-hidden">
                        <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${getPackageColor(pkg.name)}`}></div>
                        <button onClick={() => handleDelete(pkg.id)} className="absolute top-2 right-2 p-1.5 bg-gray-100 rounded-full text-gray-500 hover:bg-red-500 hover:text-white transition-colors duration-200">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                        <p className="font-extrabold text-2xl text-gray-800 mt-2">{pkg.name}</p>
                        <div className="text-sm text-gray-700 mt-4 space-y-2">
                            <p className="flex items-center"><svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>Pages: <span className="font-bold ml-1">{pkg.pages}</span></p>
                            <p className="flex items-center"><svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>Replies/Day: <span className="font-bold ml-1">{pkg.replies}</span></p>
                            <p className="flex items-center">
                                {pkg.negativeReply ? <svg className="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> : <svg className="w-4 h-4 mr-2 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>}
                                Negative Reply: <span className={`font-bold ml-1 ${pkg.negativeReply ? 'text-green-600' : 'text-red-600'}`}>{pkg.negativeReply ? 'Enabled' : 'Disabled'}</span>
                            </p>
                        </div>
                    </div>
                )) : (
                    <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center text-center text-gray-500 bg-gray-100 rounded-xl p-8">
                        <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p className="font-semibold text-lg">No packages yet!</p>
                        <p className="text-sm">Click "Create New Package" to add one.</p>
                    </div>
                )}
            </div>

            {/* Create Package Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 transition-opacity duration-300">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl transform scale-95 transition-transform duration-300 ease-out">
                        <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Create New Package
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Package Name</label>
                                <input type="text" name="name" id="name" value={newPackage.name} onChange={handleInputChange} placeholder="e.g., Gold, Platinum" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"/>
                            </div>
                            <div>
                                <label htmlFor="pages" className="block text-sm font-medium text-gray-700 mb-1">No. of Pages</label>
                                <input type="number" name="pages" id="pages" value={newPackage.pages} onChange={handleInputChange} placeholder="e.g., 25" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"/>
                            </div>
                            <div>
                                <label htmlFor="replies" className="block text-sm font-medium text-gray-700 mb-1">No. of Replies per Day</label>
                                <input type="number" name="replies" id="replies" value={newPackage.replies} onChange={handleInputChange} placeholder="e.g., 150" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"/>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <span className="text-sm font-medium text-gray-700">Negative Comment Reply</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" name="negativeReply" checked={newPackage.negativeReply} onChange={handleInputChange} className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:border-gray-300 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                                </label>
                            </div>
                            <div className="pt-4">
                                {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
                                <div className="flex justify-end gap-4">
                                     <button onClick={() => setIsModalOpen(false)} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg">Cancel</button>
                                     <button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg shadow-lg">Save Package</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Packages