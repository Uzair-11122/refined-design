// Inventory Management JavaScript

// Sample inventory data
let inventory = [
    {
        id: 'RD001',
        name: 'Calacatta Gold Dining Table',
        category: 'dining-tables',
        material: 'calacatta-gold',
        dimensions: { length: 200, width: 100, height: 75 },
        price: 45000,
        cost: 28000,
        status: 'available',
        description: 'Exquisite Calacatta Gold marble dining table with dramatic veining patterns. Perfect for luxury entertaining.',
        image: '',
        notes: 'Hand-selected from Italian quarries',
        dateAdded: new Date('2024-01-15')
    },
    {
        id: 'RD002',
        name: 'Carrara Marble Coffee Table',
        category: 'coffee-tables',
        material: 'carrara-marble',
        dimensions: { length: 120, width: 60, height: 45 },
        price: 18000,
        cost: 12000,
        status: 'available',
        description: 'Classic Carrara marble coffee table with subtle gray veining. Timeless elegance for any living space.',
        image: '',
        notes: 'Available in multiple sizes',
        dateAdded: new Date('2024-01-20')
    },
    {
        id: 'RD003',
        name: 'Statuario Kitchen Countertop',
        category: 'countertops',
        material: 'statuario-marble',
        dimensions: { length: 300, width: 60, height: 3 },
        price: 32000,
        cost: 20000,
        status: 'reserved',
        description: 'Premium Statuario marble countertop with bold veining. Professional sealing included.',
        image: '',
        notes: 'Reserved for Villa Project - Dubai Hills',
        dateAdded: new Date('2024-02-01')
    },
    {
        id: 'RD004',
        name: 'Travertine Console Table',
        category: 'statement-furniture',
        material: 'travertine',
        dimensions: { length: 150, width: 40, height: 80 },
        price: 25000,
        cost: 16000,
        status: 'sold',
        description: 'Unique travertine console table with natural texture. One-of-a-kind statement piece.',
        image: '',
        notes: 'Sold to Emirates Palace project',
        dateAdded: new Date('2024-01-10')
    },
    {
        id: 'RD005',
        name: 'Custom Marble Dining Set',
        category: 'dining-tables',
        material: 'calacatta-gold',
        dimensions: { length: 250, width: 120, height: 75 },
        price: 65000,
        cost: 40000,
        status: 'custom',
        description: 'Bespoke Calacatta Gold dining table with matching chairs. Custom design for luxury villa.',
        image: '',
        notes: 'Custom order - Delivery scheduled for March 2024',
        dateAdded: new Date('2024-02-15')
    }
];

// Global variables
let filteredInventory = [...inventory];
let editingItemId = null;

// Initialize inventory management
document.addEventListener('DOMContentLoaded', function() {
    initializeInventory();
    setupEventListeners();
    updateStats();
    renderInventoryTable();
});

// Initialize inventory system
function initializeInventory() {
    // Load inventory from localStorage if available
    const savedInventory = localStorage.getItem('refinedDesignInventory');
    if (savedInventory) {
        inventory = JSON.parse(savedInventory);
        filteredInventory = [...inventory];
    }
    
    // Save to localStorage
    saveInventory();
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Filter functionality
    const categoryFilter = document.getElementById('categoryFilter');
    const statusFilter = document.getElementById('statusFilter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleFilter);
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', handleFilter);
    }
    
    // Form submission
    const itemForm = document.getElementById('itemForm');
    if (itemForm) {
        itemForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Modal close on outside click
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('itemModal');
        const detailsModal = document.getElementById('itemDetailsModal');
        
        if (event.target === modal) {
            closeModal();
        }
        
        if (event.target === detailsModal) {
            closeDetailsModal();
        }
    });
}

// Handle search input
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    filterInventory(searchTerm);
}

// Handle filter changes
function handleFilter() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    
    filterInventory(searchInput, categoryFilter, statusFilter);
}

// Filter inventory based on search and filters
function filterInventory(searchTerm = '', category = '', status = '') {
    filteredInventory = inventory.filter(item => {
        const matchesSearch = !searchTerm || 
            item.name.toLowerCase().includes(searchTerm) ||
            item.id.toLowerCase().includes(searchTerm) ||
            item.material.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !category || item.category === category;
        const matchesStatus = !status || item.status === status;
        
        return matchesSearch && matchesCategory && matchesStatus;
    });
    
    renderInventoryTable();
}

// Render inventory table
function renderInventoryTable() {
    const tableBody = document.getElementById('inventoryTableBody');
    
    if (!tableBody) return;
    
    if (filteredInventory.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>No items found</h3>
                    <p>Try adjusting your search criteria or add new items to your inventory.</p>
                    <button class="btn btn-primary" onclick="openAddItemModal()">
                        <i class="fas fa-plus"></i> Add First Item
                    </button>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = filteredInventory.map(item => `
        <tr class="fade-in">
            <td class="item-image-cell">
                ${item.image ? 
                    `<img src="${item.image}" alt="${item.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">` : 
                    ''
                }
                <div class="item-image-placeholder" style="${item.image ? 'display: none;' : ''}">
                    <i class="fas fa-image"></i>
                </div>
            </td>
            <td class="item-details-cell">
                <div class="item-name">${item.name}</div>
                <div class="item-id">ID: ${item.id}</div>
            </td>
            <td>
                <span class="category-badge category-${item.category}">
                    ${formatCategory(item.category)}
                </span>
            </td>
            <td>
                <span class="material-badge">
                    ${formatMaterial(item.material)}
                </span>
            </td>
            <td class="dimensions-cell">
                ${formatDimensions(item.dimensions)}
            </td>
            <td class="price-cell">
                AED ${item.price.toLocaleString()}
            </td>
            <td>
                <span class="status-badge status-${item.status}">
                    ${formatStatus(item.status)}
                </span>
            </td>
            <td class="actions-cell">
                <button class="action-btn view" onclick="viewItem('${item.id}')" title="View Details">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="action-btn edit" onclick="editItem('${item.id}')" title="Edit Item">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete" onclick="deleteItem('${item.id}')" title="Delete Item">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        </tr>
    `).join('');
    
    // Trigger fade-in animation
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => {
            el.classList.add('visible');
        });
    }, 100);
}

// Update statistics
function updateStats() {
    const totalItems = inventory.length;
    const availableItems = inventory.filter(item => item.status === 'available').length;
    const pendingOrders = inventory.filter(item => item.status === 'reserved' || item.status === 'custom').length;
    const totalValue = inventory.reduce((sum, item) => sum + item.price, 0);
    
    document.getElementById('totalItems').textContent = totalItems;
    document.getElementById('availableItems').textContent = availableItems;
    document.getElementById('pendingOrders').textContent = pendingOrders;
    document.getElementById('totalValue').textContent = `AED ${totalValue.toLocaleString()}`;
}

// Format category for display
function formatCategory(category) {
    return category.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Format material for display
function formatMaterial(material) {
    return material.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Format dimensions for display
function formatDimensions(dimensions) {
    if (!dimensions) return '-';
    return `${dimensions.length} × ${dimensions.width} × ${dimensions.height}`;
}

// Format status for display
function formatStatus(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
}

// Open add item modal
function openAddItemModal() {
    editingItemId = null;
    document.getElementById('modalTitle').textContent = 'Add New Item';
    document.getElementById('itemForm').reset();
    document.getElementById('itemModal').style.display = 'block';
}

// Open edit item modal
function editItem(itemId) {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;
    
    editingItemId = itemId;
    document.getElementById('modalTitle').textContent = 'Edit Item';
    
    // Populate form with item data
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemMaterial').value = item.material;
    document.getElementById('itemStatus').value = item.status;
    document.getElementById('itemLength').value = item.dimensions?.length || '';
    document.getElementById('itemWidth').value = item.dimensions?.width || '';
    document.getElementById('itemHeight').value = item.dimensions?.height || '';
    document.getElementById('itemPrice').value = item.price || '';
    document.getElementById('itemCost').value = item.cost || '';
    document.getElementById('itemDescription').value = item.description || '';
    document.getElementById('itemImage').value = item.image || '';
    document.getElementById('itemNotes').value = item.notes || '';
    
    document.getElementById('itemModal').style.display = 'block';
}

// View item details
function viewItem(itemId) {
    const item = inventory.find(i => i.id === itemId);
    if (!item) return;
    
    document.getElementById('detailsTitle').textContent = item.name;
    document.getElementById('detailsName').textContent = item.name;
    document.getElementById('detailsCategory').textContent = formatCategory(item.category);
    document.getElementById('detailsMaterial').textContent = formatMaterial(item.material);
    document.getElementById('detailsStatus').textContent = formatStatus(item.status);
    document.getElementById('detailsDimensions').textContent = formatDimensions(item.dimensions);
    document.getElementById('detailsPrice').textContent = `AED ${item.price.toLocaleString()}`;
    document.getElementById('detailsCost').textContent = `AED ${item.cost.toLocaleString()}`;
    
    // Calculate profit margin
    const margin = item.cost ? ((item.price - item.cost) / item.price * 100).toFixed(1) : 0;
    document.getElementById('detailsMargin').textContent = `${margin}%`;
    
    document.getElementById('detailsDescription').textContent = item.description || 'No description available';
    document.getElementById('detailsNotes').textContent = item.notes || 'No notes available';
    
    // Handle image
    const imageElement = document.getElementById('detailsImage');
    if (item.image) {
        imageElement.innerHTML = `<img src="${item.image}" alt="${item.name}" onerror="this.parentElement.innerHTML='<i class=\\"fas fa-image\\"></i><p>Image not available</p>'">`;
    } else {
        imageElement.innerHTML = '<i class="fas fa-image"></i><p>No Image Available</p>';
    }
    
    document.getElementById('itemDetailsModal').style.display = 'block';
}

// Delete item
function deleteItem(itemId) {
    if (!confirm('Are you sure you want to delete this item? This action cannot be undone.')) {
        return;
    }
    
    const itemIndex = inventory.findIndex(i => i.id === itemId);
    if (itemIndex === -1) return;
    
    inventory.splice(itemIndex, 1);
    saveInventory();
    updateStats();
    filterInventory();
    
    showNotification('Item deleted successfully', 'success');
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const itemData = {
        name: formData.get('itemName'),
        category: formData.get('itemCategory'),
        material: formData.get('itemMaterial'),
        status: formData.get('itemStatus'),
        dimensions: {
            length: parseFloat(formData.get('itemLength')) || null,
            width: parseFloat(formData.get('itemWidth')) || null,
            height: parseFloat(formData.get('itemHeight')) || null
        },
        price: parseFloat(formData.get('itemPrice')) || 0,
        cost: parseFloat(formData.get('itemCost')) || 0,
        description: formData.get('itemDescription'),
        image: formData.get('itemImage'),
        notes: formData.get('itemNotes')
    };
    
    // Validate required fields
    if (!itemData.name || !itemData.category || !itemData.material || !itemData.status || !itemData.price) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (editingItemId) {
        // Update existing item
        const itemIndex = inventory.findIndex(i => i.id === editingItemId);
        if (itemIndex !== -1) {
            inventory[itemIndex] = { ...inventory[itemIndex], ...itemData };
            showNotification('Item updated successfully', 'success');
        }
    } else {
        // Add new item
        const newItem = {
            id: generateItemId(),
            ...itemData,
            dateAdded: new Date()
        };
        inventory.push(newItem);
        showNotification('Item added successfully', 'success');
    }
    
    saveInventory();
    updateStats();
    filterInventory();
    closeModal();
}

// Generate unique item ID
function generateItemId() {
    const prefix = 'RD';
    const existingIds = inventory.map(item => parseInt(item.id.replace(prefix, '')));
    const maxId = existingIds.length > 0 ? Math.max(...existingIds) : 0;
    return `${prefix}${String(maxId + 1).padStart(3, '0')}`;
}

// Close modal
function closeModal() {
    document.getElementById('itemModal').style.display = 'none';
    editingItemId = null;
}

// Close details modal
function closeDetailsModal() {
    document.getElementById('itemDetailsModal').style.display = 'none';
}

// Save inventory to localStorage
function saveInventory() {
    localStorage.setItem('refinedDesignInventory', JSON.stringify(inventory));
}

// Export inventory
function exportInventory() {
    const dataStr = JSON.stringify(inventory, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `refined-design-inventory-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    showNotification('Inventory exported successfully', 'success');
}

// Print inventory
function printInventory() {
    window.print();
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#28a745';
            break;
        case 'error':
            notification.style.backgroundColor = '#dc3545';
            break;
        case 'warning':
            notification.style.backgroundColor = '#ffc107';
            notification.style.color = '#000';
            break;
        default:
            notification.style.backgroundColor = '#17a2b8';
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Ctrl/Cmd + N: Add new item
    if ((event.ctrlKey || event.metaKey) && event.key === 'n') {
        event.preventDefault();
        openAddItemModal();
    }
    
    // Escape: Close modals
    if (event.key === 'Escape') {
        closeModal();
        closeDetailsModal();
    }
    
    // Ctrl/Cmd + F: Focus search
    if ((event.ctrlKey || event.metaKey) && event.key === 'f') {
        event.preventDefault();
        document.getElementById('searchInput').focus();
    }
});

// Auto-save functionality
setInterval(() => {
    saveInventory();
}, 30000); // Auto-save every 30 seconds

// Initialize tooltips for action buttons
document.addEventListener('DOMContentLoaded', function() {
    // Add tooltip functionality
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            const title = this.getAttribute('title');
            if (title) {
                const tooltip = document.createElement('div');
                tooltip.className = 'tooltip';
                tooltip.textContent = title;
                tooltip.style.cssText = `
                    position: absolute;
                    background: #333;
                    color: white;
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-size: 12px;
                    z-index: 1000;
                    pointer-events: none;
                    white-space: nowrap;
                `;
                
                document.body.appendChild(tooltip);
                
                const rect = this.getBoundingClientRect();
                tooltip.style.left = rect.left + 'px';
                tooltip.style.top = (rect.top - 30) + 'px';
                
                this.tooltipElement = tooltip;
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (this.tooltipElement) {
                this.tooltipElement.remove();
                this.tooltipElement = null;
            }
        });
    });
});

// Console welcome message for inventory
console.log(`
%cRefined Design Inventory Management
%cLuxury Furniture Inventory System
%cFeatures:
• Add, edit, and delete inventory items
• Search and filter functionality
• Export and print capabilities
• Real-time statistics
• Responsive design

Keyboard Shortcuts:
• Ctrl/Cmd + N: Add new item
• Ctrl/Cmd + F: Focus search
• Escape: Close modals
`, 
'color: #8B4513; font-size: 18px; font-weight: bold;',
'color: #2c3e50; font-size: 14px; font-weight: bold;',
'color: #666; font-size: 12px;'
);
