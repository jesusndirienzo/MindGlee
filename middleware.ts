import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
  // Debug: Add header to confirm middleware is running
  const response = NextResponse.next()
  response.headers.set('x-mindglee-middleware', 'active')

  // Allow Sentry tunnelRoute to pass through without modification
  if (request.nextUrl.pathname === '/monitoring') {
    response.headers.set('x-mindglee-monitoring', 'bypass')
    return response
  }

  // ...add your other middleware logic here if needed...

  return response
}

// Optionally, specify the matcher if you want to limit middleware to certain paths
// export const config = {
//   matcher: ['/((?!_next|monitoring).*)'],
// }
