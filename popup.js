document.getElementById('rearrangeBtn').addEventListener('click', () => rearrangeTabs(false));
document.getElementById('groupBtn').addEventListener('click', () => rearrangeTabs(true));

async function rearrangeTabs(createGroups) {
  const btn = event.target;
  const status = document.getElementById('status');
  
  btn.disabled = true;
  document.getElementById('rearrangeBtn').disabled = true;
  document.getElementById('groupBtn').disabled = true;
  status.textContent = createGroups ? 'Organizing & grouping...' : 'Rearranging...';
  status.className = '';
  
  try {
    // Get current window
    const currentWindow = await chrome.windows.getCurrent();
    
    // Get all tabs in current window
    const tabs = await chrome.tabs.query({ windowId: currentWindow.id });
    
    // Extract domain + first path segment from URL (only for specific domains)
    function getDomain(url) {
      try {
        const urlObj = new URL(url);
        const hostname = urlObj.hostname;
        const pathParts = urlObj.pathname.split('/').filter(p => p.length > 0);
        
        // Domains where we want to separate by first path segment
        const splitByPath = [
          'google.com',
          'www.google.com'
        ];
        
        // If this is a domain we want to split by path, include first path segment
        if (splitByPath.includes(hostname) && pathParts.length > 0) {
          return `${hostname}/${pathParts[0]}`;
        }
        
        return hostname;
      } catch {
        return url;
      }
    }
    
    // Group tabs by domain, preserving original order
    const domainGroups = new Map();
    const domainOrder = [];
    
    tabs.forEach(tab => {
      const domain = getDomain(tab.url);
      
      if (!domainGroups.has(domain)) {
        domainGroups.set(domain, []);
        domainOrder.push(domain);
      }
      
      domainGroups.get(domain).push(tab);
    });
    
    // Build new order: for each domain, add all its tabs in original order
    const newOrder = [];
    domainOrder.forEach(domain => {
      newOrder.push(...domainGroups.get(domain));
    });
    
    // Move tabs to their new positions
    for (let i = 0; i < newOrder.length; i++) {
      await chrome.tabs.move(newOrder[i].id, { index: i });
    }
    
    // Create tab groups if requested
    if (createGroups) {
      const colors = ['grey', 'blue', 'red', 'yellow', 'green', 'pink', 'purple', 'cyan', 'orange'];
      let colorIndex = 0;
      let currentIndex = 0;
      
      // Function to create a short name from domain
      function getShortName(domain) {
        // Remove www. prefix if present
        let name = domain.replace(/^www\./, '');
        
        // Extract the main part (before first dot or slash)
        const parts = name.split(/[./]/);
        name = parts[0];
        
        // Capitalize first letter
        return name.charAt(0).toUpperCase() + name.slice(1);
      }
      
      for (const domain of domainOrder) {
        const tabsInGroup = domainGroups.get(domain);
        
        if (tabsInGroup.length > 1) {
          // Create a group for this domain
          const tabIds = tabsInGroup.map(t => t.id);
          const groupId = await chrome.tabs.group({ tabIds });
          
          // Set group title and color
          await chrome.tabGroups.update(groupId, {
            title: getShortName(domain),
            color: colors[colorIndex % colors.length],
            collapsed: false
          });
          
          colorIndex++;
        }
        
        currentIndex += tabsInGroup.length;
      }
      
      status.textContent = `✓ Organized ${tabs.length} tabs into ${colorIndex} groups`;
    } else {
      status.textContent = `✓ Organized ${tabs.length} tabs`;
    }
    
    status.className = 'success';
    
    setTimeout(() => {
      window.close();
    }, 1500);
    
  } catch (error) {
    status.textContent = 'Error: ' + error.message;
    status.style.color = '#d93025';
    document.getElementById('rearrangeBtn').disabled = false;
    document.getElementById('groupBtn').disabled = false;
  }
}