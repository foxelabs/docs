---
description: "A free Loggedin add-on that records every WordPress sign-in, sign-out and forced logout, with the device, IP address and why each session ended."
title: Login History
---

# Login History

The **Login History** add-on keeps a log of sign-ins and sign-outs on your
site. Because it works with Loggedin, it records more than when someone
signed in: it also records why each session ended. A session can be
signed out by a newer login at the device limit, blocked at the limit,
signed out by an administrator, signed out after a password change,
unlocked by email, or signed out for being idle.

Login History is free, on
[WordPress.org](https://wordpress.org/plugins/loggedin-login-history/).
It needs Loggedin 3.4.0 or later.

When active, the add-on adds:

- **Manage › Login history** (`&tab=login-history`) to **Users →
  Loggedin**: the whole log, with search, filters and a CSV export.
- **Settings › History** (`&tab=login-history-settings`): how long
  records are kept, failed logins, and how IP addresses are stored.
- A **Login history** section on user profiles, below Loggedin's list of
  the user's sessions.

[[toc]]

## What it records

Each row is one event, with the time, the user, the device ("Chrome on
macOS") and the IP address.

| Event | When it's recorded |
| --- | --- |
| **Signed in** | A user signs in. |
| **Signed out** | A user signs out. |
| **Failed login** | Someone tries to sign in with the wrong details. Off by default; see [Failed logins](#failed-logins). |
| **Blocked at the limit** | Loggedin refused a login because the account was at its limit and the [login logic](/loggedin/general-settings) is **Block New**. |
| **Signed out by a newer login** | Loggedin ended a session to make room for a newer login (**Logout All** or **Logout Oldest**). |
| **Signed out by someone** | An administrator, the user from their profile, or WP-CLI signed out one session or every session. The row says who did it. |
| **Every user signed out** | Someone signed out every user on the site at once. |
| **Signed out after a password change** | Loggedin ended a user's other sessions after they changed their password. |
| **Unlock email sent** | A blocked user asked for a [self-unlock](/loggedin/lockout-recovery) email. |
| **Unlocked by email** | A user followed the unlock link, which ended their other sessions. |
| **Signed out when idle** | [Auto logout](/loggedin/auto-logout) signed a user out for being idle. |

Rows that end a session also say how long the session lasted. Other
details appear under the event name: who signed the user out, "every
device" when all of a user's sessions ended at once, how long the user
was idle, or how many failed attempts were grouped.

WordPress doesn't keep a login history, so the log starts when you
activate the add-on.

::: info Nothing on a normal page load
Each event is one database write when it happens. Nothing runs on a
normal page view, and the add-on doesn't track who is "online now", which
would mean a write on every page view. It makes no remote calls: no IP
lookups, tracking or ads.
:::

## The Login history page

**Users → Loggedin → Manage › Login history** shows the log in a
[DataViews](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-dataviews/)
table, the same kind of table as the
[Active Sessions](/loggedin/addons/active-sessions) page. Records are
listed newest first, and the card's header says how many match.

| Column | What it shows |
| --- | --- |
| **When** | The date and time, in the site's date and time formats (**Settings → General**). |
| **User** | The user's display name. **Deleted user** when the account no longer exists, **Unknown user** for a failed login with a username that doesn't exist. |
| **What happened** | The event, with its details underneath. |
| **Device** | Browser and system, read from the user agent. |
| **IP address** | The address the request came from, as your [IP address setting](#ip-addresses) stores it. |

Hide or reorder columns, and change the density, from the DataViews
**View options** menu at the top right of the table. Your view (columns,
filters, search, page size) is saved in your browser's `localStorage`
under `loggedin_login_history_view`, so it is still there next time.

### Search and filters

- **Search** finds one user's records by **username or email address**.
  The match is exact, so part of a name finds nothing.
- **What happened** filters by event.
- **Period** limits the log to the last 24 hours, 7 days, 30 days or 90
  days. It is set to **Last 30 days** by default. Remove it to see every
  record.
- **IP address** (under **Add filter**) shows the records from one
  address.

Click a user's name in the table to search for that user, or an IP
address to filter by it. **Reset** puts the filters back to the default.

The page size can be 10, 25 (the default), 50 or 100 records.

::: info Empty states
Before anything has been recorded, the table says **Nothing recorded
yet**. When the search and filters match nothing, it says **No records
match these filters**, with a **Clear filters** button. If the log can't
be loaded, it shows **The login history couldn't be loaded** with a
**Try again** button.
:::

### Export CSV

**Export CSV**, at the top of the card, downloads every record that
matches the current search and filters, not only the page you are on.
The file is named `login-history-YYYY-MM-DD.csv` and has these columns:
**Time (UTC)**, **User**, **User ID**, **Event**, **Device**,
**IP address** and **Details**.

Cells that start with `=`, `+`, `-` or `@` get a leading `'`, so a
spreadsheet shows them as text and never runs them as formulas.

## On user profiles

Each user's profile gets a **Login history** section with their last ten
events, below Loggedin's
[list of their sessions](/loggedin/user-sessions). People see their own
history. Only users who can list users (administrators, by default) see
anyone else's.

When a user has more than ten records, administrators get a **See the
full history** link. It opens the Login history page searched for that
user, with the default filters.

## Settings

**Users → Loggedin → Settings › History** has one **Login history**
card. On multisite the settings are on the main site and apply to the
whole network.

| Setting | Default | What it does |
| --- | --- | --- |
| **Keep records for** | `90` days | Records older than this are deleted. 1 to 3650 days. |
| **Record failed logins** | Off | Records attempts to sign in with the wrong details. |
| **IP addresses** | **Store in full** | **Store in full**, **Store anonymised** or **Don't store**. |

### Retention

Old records are deleted a few at a time as new ones are written: on
roughly one write in fifty, up to 1,000 records older than **Keep records
for** are removed. There is no cron job. A site with no logins for a
while keeps its old records until the next ones arrive.

### Failed logins

Failed logins are off by default. When you turn them on:

- Repeated attempts on the same account from the same address within ten
  minutes are grouped into one row, which counts the attempts.
- If more than 500 new failed-login rows arrive in an hour, recording
  pauses until the hour is up, so an attack can't fill your database. The
  Login history page shows **Failed logins aren't being recorded for
  now** and when recording resumes.
- An attempt with a username that doesn't exist is recorded under
  **Unknown user**.

Login History only records failed logins. It never blocks or locks
anyone out.

### IP addresses

- **Store in full** keeps the whole address.
- **Store anonymised** zeroes the last part of each address, using
  WordPress's `wp_privacy_anonymize_ip()`, so it points to a network
  rather than a device.
- **Don't store** leaves the address out.

The setting applies to new records. Records already in the log keep the
address they were saved with.

::: warning Behind a proxy or CDN
Login History trusts only the address the server sees (`REMOTE_ADDR`),
because any visitor can fake a forwarding header. Behind a proxy or CDN
every visitor can then have the same address. Use the
[`loggedin_login_history_ip`](#loggedin-login-history-ip) filter to read
the header your proxy or CDN sets.
:::

## Privacy

- Login History works with WordPress's **Export Personal Data** and
  **Erase Personal Data** tools (**Tools**). An export includes the
  user's records. An erase deletes them, and removes the user's name from
  records of sessions they signed out for someone else.
- It suggests text for your privacy policy under **Settings → Privacy →
  Policy Guide**.
- Uninstalling removes the log table and the settings.

## Multisite

The network shares one log, because users and their logins are
network-wide. Super admins see everyone's records. A site administrator
sees the records of their site's members only.

## For developers

### Reading the log

`loggedin_login_history_init` fires once the add-on has booted and passes
its instance. Read the log through `log()`:

```php
add_action( 'loggedin_login_history_init', function ( $history ) {
    $log = $history->log();

    // The 20 newest sign-ins for user 7 in the last week.
    $result = $log->query(
        array(
            'user'     => 7,
            'events'   => array( 'login' ),
            'after'    => gmdate( 'Y-m-d H:i:s', time() - WEEK_IN_SECONDS ),
            'per_page' => 20,
        )
    );

    // $result['items'] holds the rows, $result['total'] the count.
} );
```

| Method | Returns |
| --- | --- |
| `query( array $args )` | `items` and `total`. Arguments: `user`, `events` (slugs), `after` and `before` (GMT `Y-m-d H:i:s`), `ip`, `verifier`, `site`, `page`, `per_page` (up to 500, default 50) and `order` (`DESC` by default). |
| `devices( int $user_id, int $days )` | The devices a user signed in from, each with `device`, `last_seen` and `logins`. |
| `ips( int $user_id, int $days )` | The IP addresses a user signed in from, each with `ip`, `last_seen` and `logins`. |
| `last( int $user_id, string $event )` | The user's newest row for an event, or `null`. |

Event slugs: `login`, `logout`, `failed`, `blocked`, `displaced`,
`signed_out`, `signed_out_all_users`, `password_signout`,
`unlock_requested`, `unlocked`, `idle_logout`.

Rows are stored in their own table, `{base_prefix}loggedin_log`, never in
the `session_tokens` user meta.

### Hooks

#### `loggedin_login_history_init`

Fires once Login History has booted.

```php
do_action( 'loggedin_login_history_init', \FoxeLabs\Loggedin\LoginHistory\Plugin $plugin );
```

#### `loggedin_login_history_record`

Filters a row before it is written. Return `false` to skip it.

```php
apply_filters( 'loggedin_login_history_record', array|false $row );
```

`$row` holds the columns: `user_id`, `event`, `created_at`, `ip`,
`ua_hash`, `device`, `verifier`, `actor_id`, `attempts` and `meta` (still
an array).

```php
// Don't record sign-ins by a monitoring account.
add_filter( 'loggedin_login_history_record', function ( $row ) {
    if ( is_array( $row ) && 42 === (int) $row['user_id'] ) {
        return false;
    }
    return $row;
} );
```

Grouped failed attempts on an existing row don't pass through this
filter: only the first attempt writes a row.

#### `loggedin_login_history_recorded`

Fires after a row is written.

```php
do_action( 'loggedin_login_history_recorded', int $id, array $row );
```

#### `loggedin_login_history_ip`

Filters the IP address recorded for the current request. Return the
address from a header your proxy or CDN sets.

```php
apply_filters( 'loggedin_login_history_ip', string $ip );
```

```php
// Behind Cloudflare.
add_filter( 'loggedin_login_history_ip', function ( $ip ) {
    if ( ! empty( $_SERVER['HTTP_CF_CONNECTING_IP'] ) ) {
        return sanitize_text_field( wp_unslash( $_SERVER['HTTP_CF_CONNECTING_IP'] ) );
    }
    return $ip;
} );
```

Only read a header your proxy sets and overwrites. Anyone can send any
header to a site that isn't behind one.

#### `loggedin_login_history_failed_cap`

Filters how many new failed-login rows an hour may add before recording
pauses. Default `500`.

```php
apply_filters( 'loggedin_login_history_failed_cap', int $cap );
```

### REST endpoint

#### `GET /loggedin/v1/history`

Lists records, newest first. The response carries `X-WP-Total` and
`X-WP-TotalPages` headers.

Anyone signed in can read their own records. Only users with the
`list_users` capability can read anyone else's; for everyone else the
`user` parameter is ignored and they get their own.

| Query param | Type | Default | Notes |
| --- | --- | --- | --- |
| `user` | string | _empty_ | User ID, username or email address. |
| `event` | string | _empty_ | One event slug. |
| `period` | string | _empty_ | `day`, `week`, `month`, `quarter`, or `all` / empty for every record. |
| `ip` | string | _empty_ | Exact IP address. |
| `page` | integer | `1` | |
| `per_page` | integer | `50` | 1–100. |

Each row carries `id`, `time` (UTC, ISO 8601), `event`, `event_name`,
`user_id`, `user`, `login`, `actor_id`, `actor`, `ip`, `device`,
`attempts`, `duration` (seconds, or `null`) and `details`.

## Related

- [Active Sessions](/loggedin/addons/active-sessions): who is signed in
  right now, with per-device sign-out.
- [User Sessions](/loggedin/user-sessions): session counts on the Users
  screen, and each user's devices on their profile.
- [Auto Logout](/loggedin/auto-logout): the idle sign-outs this add-on
  records.
