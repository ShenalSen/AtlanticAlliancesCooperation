/** Stock photos. Most are darkened and cooled as DESIGN.md asks; those on About Us and in the home page panels keep their own colours. None shows the company's own property. Each is used once. */
export type SitePhoto = { src: string; width: number; height: number; alt: string; author: string | null; source: string; licence: string };

const licence = "Unsplash Licence";
// TO CONFIRM: the photographers. The files came from Unsplash's image server, which does not name them.
export const photos = {
  shipArriving: { src: "/images/photos/ship-arriving.jpg", width: 2400, height: 1602, alt: "A container ship guided by tugs towards a port, seen from above", author: null, source: "https://images.unsplash.com/photo-1606185540834-d6e7483ee1a4", licence },
  warehouseShelves: { src: "/images/photos/warehouse-shelves.jpg", width: 2400, height: 1597, alt: "Wrapped pallets on tall warehouse shelves", author: null, source: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866", licence },
  portAerial: { src: "/images/photos/port-aerial.jpg", width: 2200, height: 1467, alt: "Rows of stacked containers and cranes at a port, seen from above", author: null, source: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3", licence },
  aircraftApron: { src: "/images/photos/aircraft-apron.jpg", width: 2200, height: 1467, alt: "A large aircraft facing the camera outside an airport terminal", author: null, source: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1", licence },
  warehouseAisle: { src: "/images/photos/warehouse-aisle.jpg", width: 1500, height: 2000, alt: "A long warehouse aisle between tall shelves", author: null, source: "https://images.unsplash.com/photo-1553413077-190dd305871c", licence },
  shipAtBerth: { src: "/images/photos/ship-at-berth.jpg", width: 2200, height: 1467, alt: "A loaded container ship beside port cranes", author: null, source: "https://images.unsplash.com/photo-1578575437130-527eed3abbec", licence },
  wingClouds: { src: "/images/photos/wing-clouds.jpg", width: 2200, height: 1461, alt: "An aircraft wing above evening clouds", author: null, source: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05", licence },
  sigiriya: { src: "/images/photos/sigiriya-rock.jpg", width: 2400, height: 1600, alt: "Sigiriya rock rising above misty forest in Sri Lanka", author: null, source: "https://images.unsplash.com/photo-1588598198321-9735fd52455b", licence },
  earthLights: { src: "/images/photos/earth-lights.jpg", width: 1800, height: 1198, alt: "City lights on the night side of the Earth, seen from space", author: null, source: "https://images.unsplash.com/photo-1451187580459-43490279c0fa", licence },
  handshake: { src: "/images/photos/handshake.jpg", width: 1800, height: 1202, alt: "Two people shaking hands", author: null, source: "https://images.unsplash.com/photo-1521791136064-7986c2920216", licence },
  shipLoaded: { src: "/images/photos/ship-loaded.jpg", width: 2000, height: 1333, alt: "A fully loaded container ship at sea", author: null, source: "https://images.unsplash.com/photo-1605745341112-85968b19335b", licence },
  aircraftClimbing: { src: "/images/photos/aircraft-climbing.jpg", width: 2000, height: 1333, alt: "An aircraft climbing through clouds, seen from below", author: null, source: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b", licence },
  portCranes: { src: "/images/photos/port-cranes-colour.jpg", width: 2000, height: 1335, alt: "Cranes working over stacked containers at a port at night", author: null, source: "https://images.unsplash.com/photo-1511578194003-00c80e42dc9b", licence },
  lorryRoad: { src: "/images/photos/lorry-mono.jpg", width: 1800, height: 1200, alt: "A lorry on an open road below mountains and storm clouds", author: null, source: "https://images.unsplash.com/photo-1473445730015-841f29a9490b", licence },
  supplierFloor: { src: "/images/photos/factory-colour.jpg", width: 2000, height: 1335, alt: "A factory floor with finished goods packed in boxes", author: null, source: "https://images.unsplash.com/photo-1589792923962-537704632910", licence },
} satisfies Record<string, SitePhoto>;
