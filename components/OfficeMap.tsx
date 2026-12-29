"use client";

import { useState } from "react";

/** Google Maps loads only when the visitor asks for it. */
export function OfficeMap({ query, note }: { query: string; note: string }) {
  const [visible, setVisible] = useState(false);

  return visible ? (
    <>
      <iframe className="map" title="Map of the office area" src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`} />
      {note && <p className="map-note">{note}</p>}
    </>
  ) : (
    <div className="map">
      <button className="button button-quiet" type="button" onClick={() => setVisible(true)}>Show map</button>
      <small>Loads Google Maps, which may collect data about your visit.</small>
    </div>
  );
}
