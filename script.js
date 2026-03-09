// 1. The Function to Save a New Event
function saveEvent() {
    const title = document.getElementById('eventTitle').value;
    const date = document.getElementById('eventDate').value;

    // Validation: Don't save if fields are empty
    if (title === '' || date === '') {
        alert("Please enter both a title and a date!");
        return;
    }

    // Create the event object with a unique ID
    const newEvent = {
        title: title,
        date: date,
        id: Date.now() // This uses the current time as a unique ID
    };

    // Get existing events from LocalStorage or an empty array
    const events = JSON.parse(localStorage.getItem('campusEvents')) || [];

    // Add the new event to our list
    events.push(newEvent);

    // Save the updated list back to the browser's memory
    localStorage.setItem('campusEvents', JSON.stringify(events));

    // Clear the input fields for the next entry
    document.getElementById('eventTitle').value = '';
    document.getElementById('eventDate').value = '';

    // Refresh the list on the screen
    displayEvents();
}

// 2. The Function to Display Events on the Screen
function displayEvents() {
    const eventList = document.getElementById('eventList');
    const events = JSON.parse(localStorage.getItem('campusEvents')) || [];

    document.getElementById('eventCount').innerText = events.length;

    if (events.length === 0) {
        eventList.innerHTML = '<p style="color:gray;">No events scheduled yet.</p>';
        return;
    }

    eventList.innerHTML = events.map(ev => `
        <div class="event-card">
            <div>
                <strong>${ev.title}</strong> <br>
                <small>${ev.date}</small>
            </div>
            <button class="delete-btn" onclick="deleteEvent(${ev.id})">Delete</button>
        </div>
    `).join('');
}

// 3. The Function to Delete an Event
function deleteEvent(id) {
    let events = JSON.parse(localStorage.getItem('campusEvents')) || [];
    events = events.filter(ev => ev.id !== id);
    localStorage.setItem('campusEvents', JSON.stringify(events));
    displayEvents();
}

// 4. Run this immediately when the page loads so old events show up
window.onload = displayEvents;