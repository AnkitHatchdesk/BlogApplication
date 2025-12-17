// components/BootstrapClient.js
"use client";

import { useEffect } from 'react';

 function BootstrapClient() {
  useEffect(() => {
    // Dynamically import bootstrap JS on the client side
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);
  return null;
}

export default BootstrapClient;