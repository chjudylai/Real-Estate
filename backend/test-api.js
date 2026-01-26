async function testCreateProperty() {
    try {
        const property = {
            title: 'API Test Property',
            country: 'Taiwan',
            city: 'Taipei',
            address: 'Test Address 123',
            size_ping: 30.5,
            cost: 15000000,
            status: 'AVAILABLE'
        };

        console.log('Sending request to http://localhost:3000/properties...');

        const response = await fetch('http://localhost:3000/properties', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(property)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
        }

        const data = await response.json();
        console.log('Success! Created property:', data);
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testCreateProperty();
