import { NextRequest, NextResponse } from 'next/server'

const POSTHOG_HOST = 'https://us.i.posthog.com'

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const params = await context.params
  const path = params.path.join('/')
  const url = new URL(request.url)

  try {
    const body = await request.text()

    console.log('📤 PostHog proxy POST:', `${POSTHOG_HOST}/${path}`)

    const response = await fetch(`${POSTHOG_HOST}/${path}${url.search}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body,
    })

    const data = await response.text()

    console.log('✅ PostHog proxy response:', response.status)

    // Handle 204 No Content - return empty response
    if (response.status === 204) {
      return new NextResponse(null, {
        status: 204,
      })
    }

    return new NextResponse(data, {
      status: response.status,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  } catch (error) {
    console.error('❌ PostHog proxy error:', error)
    return new NextResponse('Proxy error', { status: 500 })
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const params = await context.params
  const path = params.path.join('/')
  const url = new URL(request.url)

  try {
    console.log('📤 PostHog proxy GET:', `${POSTHOG_HOST}/${path}`)

    const response = await fetch(`${POSTHOG_HOST}/${path}${url.search}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const data = await response.text()

    console.log('✅ PostHog proxy response:', response.status)

    // Handle 204 No Content - return empty response
    if (response.status === 204) {
      return new NextResponse(null, {
        status: 204,
      })
    }

    return new NextResponse(data, {
      status: response.status,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  } catch (error) {
    console.error('❌ PostHog proxy error:', error)
    return new NextResponse('Proxy error', { status: 500 })
  }
}
