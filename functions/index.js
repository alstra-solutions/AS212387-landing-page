const markdown = `# Alstra Telecom Services

Reliable prosumer internet, networking services and customized telecommunications solutions for homelabs, nonprofits and educational institutions.

## About Us

Alstra Telecom Services is an independent Internet Service Provider (ISP) based in Ontario, Canada. We provide connectivity and communication solutions designed to meet the evolving needs of individuals, nonprofits and educational institutions.

Alstra Telecom is a subsidiary of [Alstra Solutions Ltd.](https://alstra.ca/), a federally registered corporation.

## Our Services

### Residential Prosumer Internet Services

Reliable homelab connectivity solutions for everyday browsing, streaming, working and staying connected.

### Education Internet & Networking

Internet and networking solutions designed to support connected classrooms, educational institutions and digital learning environments.

### Nonprofit Networking Services

Secure and private network connectivity solutions for nonprofits with multiple locations and remote operations.

### Nonprofit VOIP Solutions

Flexible phone solutions for nonprofits that simplify communication and keep your teams connected.

## Network

- Autonomous System: AS212387

## IP geolocation

Our [geofeed (CSV)](https://alstra.org/geofeed.csv) publishes geolocation information for our announced IP prefixes. See the [geofeed documentation](https://alstra.org/geofeed.md).

## Contact

For abuse reports, email [abuse@alstra.org](mailto:abuse@alstra.org).

For everything else, email [noc@alstra.org](mailto:noc@alstra.org) or call +1 (647) 931-8881, Monday to Friday, 10 am to 5 pm Eastern Time.

[View AS212387 on BGP.tools](https://bgp.tools/as/212387).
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
