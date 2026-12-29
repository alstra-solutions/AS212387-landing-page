const markdown = `# Alstra Telecom Services

Reliable internet, networking and telecommunications solutions for homes, businesses and educational institutions.

## About Us

Alstra Telecom Services is an independent Internet Service Provider (ISP) based in Ontario, Canada. We provide connectivity and communication solutions designed to meet the evolving needs of individuals, businesses and educational institutions.

Alstra Telecom is a subsidiary of [Alstra Solutions Ltd.](https://alstra.ca/).

## Our Services

### Residential Internet Services

Reliable internet connectivity for everyday browsing, streaming, working and staying connected.

### Education Internet & Networking

Internet and networking solutions designed to support connected classrooms, educational institutions and digital learning environments.

### Business Tunnel Services

Secure and private network connectivity solutions for businesses with multiple locations and remote operations.

### Business Internet & Networking

Business connectivity and networking solutions designed to support productivity, operations and growth.

### Business Phone Solutions

Flexible business phone solutions that simplify communication and keep your teams connected.

## Network

- Autonomous System: AS212387

## IP geolocation

Our [geofeed (CSV)](https://alstra.org/geofeed.csv) publishes geolocation information for our announced IP prefixes. See the [geofeed documentation](https://alstra.org/geofeed.md).

## Contact

For abuse reports, email abuse@alstra.org.

[View AS212387 on BGP.tools](https://bgp.tools/as/212387).

© 2026 Alstra Telecom. All rights reserved. Ontario, Canada.
`;

const linkHeader = '</.well-known/api-catalog>; rel="api-catalog", </geofeed.csv>; rel="alternate"; type="text/csv"';

export async function onRequestGet(context) {
  const acceptsMarkdown = context.request.headers.get('Accept')?.split(',').some((part) => part.trim().split(';')[0] === 'text/markdown');
  if (acceptsMarkdown) {
    return new Response(markdown, {
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Vary': 'Accept',
        'Link': linkHeader,
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
        'Content-Security-Policy': "default-src 'self'; style-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
      }
    });
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  headers.set('Link', linkHeader);
  headers.set('Vary', 'Accept');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'DENY');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), geolocation=(), microphone=()');
  headers.set('Content-Security-Policy', "default-src 'self'; style-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
