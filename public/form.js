// Sends Soci forms to book@socipizza.com via Web3Forms.
(function () {
  var ENDPOINT = 'https://api.web3forms.com/submit';
  var ACCESS_KEY = '0a445442-6022-4f68-a6e0-ef4ffae840a6'; // public key, safe in browser code
  // Google Ads conversion label for booking requests (fill in from Google Ads > Goals > Conversions)
  var ADS_SEND_TO = window.SOCI_ADS_SEND_TO || '';
  var LOADED = Date.now();
  // Booking checks: block only addresses that clearly end in another state (customers may live out of state but marry here), and we need a real guest count and time to quote.
  var NC = /\bnorth\s+carolina\b|,\s*nc\b|\bnc\s*2[78]\d{3}\b|\b2[78]\d{3}\b/i;
  var OTHER_STATE = /,\s*(?!nc\b)(al|ak|az|ar|ca|co|ct|de|fl|ga|hi|id|il|in|ia|ks|ky|la|me|md|ma|mi|mn|ms|mo|mt|ne|nv|nh|nj|nm|ny|nd|oh|ok|or|pa|ri|sc|sd|tn|tx|ut|vt|va|wa|wv|wi|wy|dc)\s*(\d{5})?\s*(,\s*(usa|us|united states))?\s*$|,\s*(new york|california|florida|texas|south carolina|virginia|georgia|tennessee|new jersey|pennsylvania|maryland)\s*(\d{5})?\s*(,\s*(usa|us|united states))?\s*$/i;
  var JUNK = /^\s*(n\/?a|na|none|tbd|tba|unknown|idk|\?+|-+|\.+|x+|test)\s*$/i;
  var SPAMMY = /\b(funding|financing|loans?|capital|investors?|backing|merchant cash|business credit|line of credit|grant money|synergy|seo|search engine|rank(ing)? (on|in) google|web ?design|website (design|redesign|development)|marketing (services|agency)|lead generation|more leads|social media management|app development|virtual assistant|bookkeeping services|crypto|bitcoin)\b|right person to (talk|speak)|who('?s| is) the (right|best) person|decision maker|business owner\?/i;
  function checkBooking(form, d) {
    var f = function (n) { return form.querySelector('[name="' + n + '"]'); };
    var g = String(d['How many guests will be eating pizza?'] || ''), gn = (g.match(/\d+/) || [])[0];
    if (!gn || JUNK.test(g) || +gn < 5 || +gn > 2000) return [f('How many guests will be eating pizza?'), 'Please enter how many guests you expect, as a number (an estimate like 80 is fine).'];
    var ts = form.querySelector('[name="time_start"]');
    if (ts) {
      var te = form.querySelector('[name="time_end"]');
      if (!ts.value) return [ts, 'Please pick a start time (your best guess is fine).'];
      if (!te.value) return [te, 'Please pick an end time (your best guess is fine).'];
      var pm = function (v) { var m = String(v).match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i); return m ? (+m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0)) * 60 + +m[2] : null; };
      var a = pm(ts.value), b = pm(te.value);
      if (a == null) return [ts, 'Please enter a start time like 5:30 PM.'];
      if (b == null) return [te, 'Please enter an end time like 7:30 PM.'];
      if (b <= a) b += 1440; // late-night service can run past midnight
    } else {
      var t = String(d['Service time'] || '');
      if (JUNK.test(t) || !/\d|noon|morning|afternoon|evening|lunch|dinner|brunch|night|midday/i.test(t)) return [f('Service time'), 'Please enter an approximate service time, for example 6–8pm.'];
    }
    var loc = String(d['Event location'] || '');
    if (JUNK.test(loc) || loc.trim().length < 6) return [f('Event location'), 'Please enter the event address or venue, including the city.'];
    if (OTHER_STATE.test(loc) && !NC.test(loc)) return [f('Event location'), 'Sorry, we only cater events in North Carolina.'];
    return null;
  }
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var started = false;
    form.addEventListener('focusin', function () { if (!started && window.gtag) { started = true; gtag('event', 'form_start', { form: form.getAttribute('data-form') }); } });
    form.addEventListener('input', function (e) { if (e.target.setCustomValidity) e.target.setCustomValidity(''); var st = form.querySelector('.form-status'); if (st) st.textContent = ''; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type=submit]');
      var status = form.querySelector('.form-status');
      var data = {};
      new FormData(form).forEach(function (v, k) {
        if (data[k]) data[k] += ', ' + v; else data[k] = v;
      });
      // start + end pickers become one line, e.g. "6:00 PM – 8:00 PM"
      if (data.time_start || data.time_end) { data['Service time'] = (data.time_start && data.time_end) ? data.time_start + ' – ' + data.time_end : ''; delete data.time_start; delete data.time_end; }
      // "Other" text boxes replace the word "Other"
      form.querySelectorAll('[data-other-for]').forEach(function (inp) {
        var key = inp.getAttribute('data-other-for');
        if (data[key] === 'Other' && inp.value.trim()) data[key] = 'Other: ' + inp.value.trim();
        delete data[inp.name];
      });
      // show dates the way you write them: "Saturday, June 12, 2027"
      form.querySelectorAll('input[type=date]').forEach(function (d) {
        if (d.value) data[d.name] = new Date(d.value + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      });
      if (data.botcheck) return; // spam bot filled the hidden field
      delete data.botcheck;
      var spam = false;
      if (form.getAttribute('data-form') === 'booking') {
        var bad = checkBooking(form, data);
        if (bad) {
          if (window.gtag) gtag('event', 'form_blocked', { form: 'booking', reason: bad[1].slice(0, 90) });
          status.textContent = bad[1];
          if (bad[0]) { bad[0].setCustomValidity(bad[1]); bad[0].reportValidity(); bad[0].focus(); }
          return;
        }
        // sales pitches (funding, SEO, "who's the right person…") and forms filled in seconds still arrive, but flagged and kept out of the leads
        spam = SPAMMY.test(String(data["Anything else you'd like to share?"] || '')) || (Date.now() - LOADED) < 6000;
      }
      // where they came from (first visit), saved by the site header script
      try {
        var s = JSON.parse(localStorage.getItem('soci_src') || 'null');
        if (s) { data['Source (auto-detected)'] = s.src; data['First page visited'] = s.landing; }
      } catch (e) {}
      data = (form.getAttribute('data-form') === 'booking') ? bookingEmail(data) : buildEmail(data);
      if (spam) data.subject = 'Possible spam from the website (not a booking)';
      data.access_key = ACCESS_KEY;
      if (data.Email) data.replyto = data.Email;
      btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending…';
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || 'Error'); }); })
        .then(function () {
          var go = form.getAttribute('data-redirect'), kind = form.getAttribute('data-form');
          // Analytics: one event per real submission (not per thank-you page view)
          var evName = kind === 'booking' ? 'booking_submitted' : kind + '_submitted';
          if (go) {
            var done = false, leave = function () { if (!done) { done = true; try { sessionStorage.setItem('soci_sent', '1'); } catch (e) {} location.href = go; } };
            if (window.gtag) { gtag('event', evName, { form: kind, event_callback: leave, event_timeout: 1500 }); setTimeout(leave, 1600); } else leave();
            return;
          }
          form.innerHTML = '<p class="form-thanks">' + form.getAttribute('data-thanks') + '</p>';
          if (window.gtag) {
            if (kind !== 'partner') { if (ADS_SEND_TO) gtag('event', 'conversion', { send_to: ADS_SEND_TO }); gtag('event', 'generate_lead', { form: kind }); }
            gtag('event', evName, { form: kind });
          }
        })
        .catch(function (err) {
          if (window.gtag) gtag('event', 'form_error', { form: form.getAttribute('data-form'), message: String(err && err.message || err).slice(0, 90) });
          btn.disabled = false; btn.textContent = btn.dataset.label;
          status.textContent = 'Sorry, something went wrong. Please email book@socipizza.com or call (667) 290-4315.';
        });
    });
  });
  function first(n) { return String(n || '').trim().split(/\s+/)[0] || 'Someone'; }
  // Subject shows the essentials on your phone's lock screen
  function bookingEmail(d) {
    var role = d['What role will Soci Pizza play?'], pkg = d['Which package are you interested in?'];
    var guests = d['How many guests will be eating pizza?'];
    var name = ((d['First Name'] || '') + ' ' + (d['Last Name'] || '')).trim();
    var out = {
      subject: 'Form Submission - Booking Request',
      from_name: 'Soci Pizza',
      'Guests': guests, 'Date': d['Event date'], 'Time': d['Service time'], 'Location': d['Event location'],
      'Package': pkg || 'Not picked', 'Role': role, 'Name': name, 'Email': d.Email, 'Phone': d.Phone,
      'Notes': d["Anything else you'd like to share?"] || '—',
      'How they found us': d['How did you find us?'] || '—',
      'Keep me posted': d['Keep me posted'] === 'Yes' ? 'Yes' : 'No',
      'Source (auto-detected)': d['Source (auto-detected)'] || 'Unknown', 'First page visited': d['First page visited'] || '—'
    };
    if (d['Event type']) out['Event type'] = d['Event type'] + (d['Occasion detail'] ? ' · ' + d['Occasion detail'] : '');
    if (d['Public event terms']) out['Public event terms'] = d['Public event terms'];
    if (d['Expected attendance']) out['Expected attendance'] = d['Expected attendance'];
    if (d['Other food vendors']) out['Other food vendors'] = d['Other food vendors'];
    if (d['Pizzas']) out['Pizzas'] = d['Pizzas'];
    if (d['Add-ons']) out['Add-ons'] = d['Add-ons'];
    if (d['Dietary needs']) out['Dietary needs'] = d['Dietary needs'];
    if (d['How would you like to pay?']) out['Payment'] = d['How would you like to pay?'];
    if (d['Quick estimate']) out['Quick estimate shown'] = d['Quick estimate'];
    if (d['Bundle']) out['Bundle'] = d['Bundle'];
    if (d['Backup package']) out['Backup setup'] = d['Backup package'];
    return out;
  }
  function buildEmail(d) {
    var name = ((d['First Name'] || '') + ' ' + (d['Last Name'] || '')).trim();
    var out = { subject: 'Form Submission - Soci Build Request', from_name: 'Soci Pizza' };
    for (var k in d) out[k] = d[k];
    return out;
  }

  // show/hide "Other" text boxes
  document.querySelectorAll('[data-other-for]').forEach(function (inp) {
    var key = inp.getAttribute('data-other-for');
    var form = inp.form;
    function sync() {
      var sel = form.querySelector('[name="' + key + '"]:checked') || form.querySelector('select[name="' + key + '"]');
      var on = sel && sel.value === 'Other';
      inp.hidden = !on;
    }
    form.addEventListener('change', sync); sync();
  });

  // Address / venue search with Photon (OpenStreetMap, free, no key), biased to the Raleigh area, North Carolina only.
  // The browser can also fill a saved address; that fires 'input', so the matching suggestions still show up to finish it.
  document.querySelectorAll('input[data-address]').forEach(function (inp) {
    var list = document.createElement('ul'), timer, items = [], active = -1, seq = 0;
    list.className = 'addr-list'; list.hidden = true; inp.parentNode.appendChild(list);
    function close() { list.hidden = true; active = -1; }
    function pick(i) {
      var it = items[i]; if (!it) return;
      inp.value = it.name && it.full && it.full.indexOf(it.name) !== 0 ? it.name + ', ' + it.full : (it.full || it.name);
      close();
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      // phones: address chosen, so put the keyboard away and show the field again
      if (window.matchMedia('(hover: none)').matches) {
        inp.blur();
        setTimeout(function () {
          var r = inp.getBoundingClientRect(), dock = document.querySelector('.bk-dock'), pad = dock && dock.getClientRects().length ? dock.offsetHeight + 40 : 40;
          var over = r.bottom - (window.innerHeight - pad);
          if (over > 0) window.scrollBy({ top: over, behavior: 'smooth' });
        }, 350);
      }
    }
    function render() {
      list.innerHTML = '';
      items.forEach(function (it, i) {
        var li = document.createElement('li'); li.className = i === active ? 'on' : '';
        li.innerHTML = '<strong></strong><small></small>'; li.firstChild.textContent = it.name; li.lastChild.textContent = it.full || '';
        li.addEventListener('mousedown', function (e) { e.preventDefault(); pick(i); });
        list.appendChild(li);
      });
      list.hidden = !items.length;
    }
    function toItem(f) {
      var p = f.properties || {}, street = [p.housenumber, p.street].filter(Boolean).join(' ');
      var place = p.city || p.town || p.village || p.district || p.county || '';
      var full = [street || (p.name && p.osm_key !== 'place' ? '' : ''), place, [p.state, p.postcode].filter(Boolean).join(' ')].filter(Boolean).join(', ');
      var name = p.name && p.name !== street ? p.name : (street || place);
      return { name: name, full: full, state: p.state || '' };
    }
    inp.addEventListener('input', function () {
      clearTimeout(timer); var q = inp.value.trim(), my = ++seq;
      if (q.length < 3) { items = []; render(); return; }
      timer = setTimeout(function () {
        fetch('https://photon.komoot.io/api/?q=' + encodeURIComponent(q) + '&limit=8&lang=en&lat=35.8&lon=-78.9&bbox=-84.33,33.84,-75.46,36.59')
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (my !== seq) return;
            var seen = {};
            items = (j.features || []).map(toItem).filter(function (it) { var k = it.name + '|' + it.full; if (!/north carolina/i.test(it.state) || seen[k]) return false; seen[k] = 1; return true; }).slice(0, 5);
            active = -1; render();
          })
          .catch(function () {});
      }, 250);
    });
    inp.addEventListener('keydown', function (e) {
      if (list.hidden) return;
      if (e.key === 'ArrowDown') { active = Math.min(active + 1, items.length - 1); render(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { active = Math.max(active - 1, 0); render(); e.preventDefault(); }
      else if (e.key === 'Enter' && active > -1) { pick(active); e.preventDefault(); }
      else if (e.key === 'Escape') close();
    });
    inp.addEventListener('blur', function () { setTimeout(close, 150); });
  });
})();

// Event dates: only today through 5 years ahead, so a typo like year 0001 can't be submitted
(function () {
  var t = new Date(), iso = function (d) { return d.toISOString().slice(0, 10); };
  var max = new Date(t); max.setFullYear(t.getFullYear() + 5);
  document.querySelectorAll('form[data-form] input[type=date]').forEach(function (d) {
    d.min = iso(t); d.max = iso(max);
    var w = d.closest('.datew'), sync = function () { if (w) w.classList.toggle('has', !!d.value); };
    d.addEventListener('input', sync); d.addEventListener('change', sync); sync();
  });
})();
// coming back (Back button) after a request was sent: start with a fresh form, not the frozen "Sending…" page
window.addEventListener('pageshow', function (e) {
  try { if (sessionStorage.getItem('soci_sent') && document.querySelector('form[data-redirect]')) { sessionStorage.removeItem('soci_sent'); if (e.persisted) location.reload(); } } catch (err) {}
});
