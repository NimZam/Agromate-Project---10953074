/**
 * Utility to export JSON data to CSV and trigger a download
 * @param {Array} data - Array of objects to export
 * @param {string} filename - Desired filename
 */
export const exportToCSV = (data, filename = 'export.csv') => {
    if (!data || !data.length) {
        alert('No data to export');
        return;
    }

    // Extract headers from the first object
    // We filter out complex objects or flatten them if needed
    const headers = [
        'ID', 
        'Farmer Name', 
        'Farmer Email', 
        'Disease detected', 
        'Scientific Name', 
        'Confidence', 
        'Status', 
        'Date'
    ];

    const rows = data.map(item => [
        item._id,
        item.user?.name || 'Guest Farmer',
        item.user?.email || 'N/A',
        item.diseaseName,
        item.scientificName || 'N/A',
        ((item.confidence || 0) * 100).toFixed(2) + '%',
        item.status,
        new Date(item.createdAt).toLocaleString()
    ]);

    // Construct CSV content
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(val => `"${String(val).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    // Create blobs and trigger download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
