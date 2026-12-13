import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { parseAuthInfo } from '@/lib/auth';

import { SearchPageClient } from '@/components/SearchPageClient';

export const dynamic = 'force-dynamic';

/**
 * /under 成人专区专属入口。
 * 严格按登录账号隔离：仅 joker 与管理员（owner/admin）可访问，普通观众（xiang）返回 404。
 */
export default function UnderPage() {
  const authInfo = parseAuthInfo(cookies().get('auth')?.value);
  const canAccess = Boolean(
    authInfo &&
      (authInfo.username === 'joker' ||
        authInfo.role === 'owner' ||
        authInfo.role === 'admin')
  );

  if (!canAccess) {
    notFound();
  }

  return (
    <Suspense>
      <SearchPageClient searchBase='/under' />
    </Suspense>
  );
}
