import React, { useEffect, useRef } from 'react';

const MapView = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    const initMap = () => {
      mapInstance.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: 9.03, lng: 38.75 },
        zoom: 12,
      });
    };

    // Inject the Google Maps script
    const loadGoogleMaps = () => {
      if (!window.google) {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyBBZmK4W3THNxGuCw6p3NY6vZsHRStwAZE&callback=initMap`;
        script.async = true;
        script.defer = true;
        window.initMap = initMap;
        document.body.appendChild(script);
      } else {
        initMap();
      }
    };

    loadGoogleMaps();

    // Message listener for coordinates
    const handleMessage = (event) => {
      const { lat, lng, email } = event.data;
      if (!lat || !lng) return;

      const position = { lat, lng };

      if (markerRef.current) {
        markerRef.current.setMap(null);
      }

      markerRef.current = new window.google.maps.Marker({
        position,
        map: mapInstance.current,
        title: email,
      });

      mapInstance.current.panTo(position);
      mapInstance.current.setZoom(14);
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <div style={{ height: '100vh', width: '100%' }}>
      <div id="map" ref={mapRef} style={{ height: '100%', width: '100%' }} />
    </div>
  );
};

export default MapView;
