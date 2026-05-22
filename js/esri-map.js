import unicornIconUrl from '../images/unicorn-icon.png';

var WildRydes = window.WildRydes || {};
WildRydes.map = WildRydes.map || {};

(function leafletMapScopeWrapper() {
    var wrMap = WildRydes.map;

    var map = L.map('map').setView([47.60, -122.31], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    var pinMarker = null;
    var unicornMarker = null;

    var unicornIcon = L.icon({
        iconUrl: unicornIconUrl,
        iconSize: [25, 25]
    });

    function updateCenter() {
        var c = map.getCenter();
        wrMap.center = { latitude: c.lat, longitude: c.lng };
    }

    function updateExtent() {
        var b = map.getBounds();
        wrMap.extent = {
            minLat: b.getSouth(),
            maxLat: b.getNorth(),
            minLng: b.getWest(),
            maxLng: b.getEast()
        };
    }

    map.whenReady(function () {
        updateCenter();
        updateExtent();
    });

    map.on('moveend', function () {
        updateCenter();
        updateExtent();
    });

    map.on('zoomend', function () {
        updateCenter();
        updateExtent();
    });

    map.on('click', function (event) {
        var latlng = event.latlng;
        wrMap.selectedPoint = { latitude: latlng.lat, longitude: latlng.lng };

        if (pinMarker) {
            map.removeLayer(pinMarker);
        }
        pinMarker = L.marker([latlng.lat, latlng.lng]).addTo(map);

        document.dispatchEvent(new CustomEvent('pickupChange'));
    });

    wrMap.animate = function animate(origin, dest, callback) {
        var startTime;
        var step = function animateFrame(timestamp) {
            if (!startTime) { startTime = timestamp; }
            var progress = timestamp - startTime;
            var progressPct = Math.min(progress / 2000, 1);
            var lat = origin.latitude + (dest.latitude - origin.latitude) * progressPct;
            var lng = origin.longitude + (dest.longitude - origin.longitude) * progressPct;

            if (unicornMarker) {
                map.removeLayer(unicornMarker);
            }
            unicornMarker = L.marker([lat, lng], { icon: unicornIcon }).addTo(map);

            if (progressPct < 1) {
                requestAnimationFrame(step);
            } else {
                callback();
            }
        };
        requestAnimationFrame(step);
    };

    wrMap.unsetLocation = function unsetLocation() {
        if (pinMarker) {
            map.removeLayer(pinMarker);
            pinMarker = null;
        }
    };
}());
