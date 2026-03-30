import { NextResponse } from 'next/server'
// The client you created from the Server-Side Auth instructions
import { createClient } from '@/utils/supabase/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in search params, use it as the redirection URL after refreshing the session
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (user) {
        // Check if profile exists
        const { data: profile } = await supabase
          .from('profiles')
          .select('is_approved, license_number')
          .eq('id', user.id)
          .single()

        if (!profile) {
          // New Kakao user without profile -> Create one with pending status
          await supabase.from('profiles').insert({
            id: user.id,
            full_name: user.user_metadata.full_name || user.user_metadata.name || '원장님',
            is_approved: false,
          })
          // Redirect to profile completion (same as signup for now to collect license number)
          return NextResponse.redirect(`${origin}/signup?mode=complete`)
        }

        if (!profile.license_number) {
          return NextResponse.redirect(`${origin}/signup?mode=complete`)
        }

        if (!profile.is_approved) {
          return NextResponse.redirect(`${origin}/pending`)
        }
      }

      const forwardedHost = request.headers.get('x-forwarded-host') // original origin before load balancer
      const isLocalEnv = process.env.NODE_ENV === 'development'
      if (isLocalEnv) {
        // we can be sure that there is no proxy between we and supabase, so `origin` is the correct host
        return NextResponse.redirect(`${origin}${next}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`)
      } else {
        return NextResponse.redirect(`${origin}${next}`)
      }
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/login?error=auth_error`)
}
