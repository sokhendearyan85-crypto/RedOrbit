# RedOrbit

**Threat reputation scanner for IP addresses and log files.**

RedOrbit helps you investigate suspicious IP addresses with reputation data, geographic context and actionable evidence.

**Live site:** https://redorbit-web.redorbit.workers.dev/

## Features

- **IP reputation lookups** powered by [AbuseIPDB](https://www.abuseipdb.com/)
- **Bulk IP scanning:** upload files containing large numbers of IP addresses (see supported formats below)
- **Detailed results:** verdict, abuse score, report count, report categories, recent comments, network owner, country, usage type and Tor exit node status
- **Dashboard** with processed, malicious, normal and clean counts, severity distribution and a 3D network view
- **Export** results as CSV or JSON

## How to use

1. Open the live site.
2. Enter an IP address, or drop in a log file.
3. Start the scan.
4. Review the verdicts and download the results if needed.

Only public IP addresses are checked. Private and reserved addresses are skipped.

## Bulk upload

Check many IP addresses in one go. Drop your files onto the upload area, or click to browse, then select **Start scan**.

| Format | Extension |
| --- | --- |
| PDF document | `.pdf` |
| Plain text | `.txt` |
| CSV | `.csv` |
| JSON | `.json` |
| Log file | `.log` |
| XML | `.xml` |
| Web page | `.html` |
| Email | `.eml` |

Large scans are subject to the daily lookup limit of your AbuseIPDB plan.

## Understanding the results

| Field | Meaning |
| --- | --- |
| Confidence score | AbuseIPDB's 0 to 100 rating of how confident it is that the address is abusive |
| Reports | Number of abuse reports in the last 90 days, and how many users filed them |
| ISP and country | Who provides the address and where it is placed |
| Usage type | For example data center, home broadband or mobile network |

## If you find a malicious IP

1. **Confirm** it with a second source such as [Cisco Talos](https://talosintelligence.com).
2. **Check logs** to find which devices contacted it and when.
3. **Report** it to your IT or security team.
4. **Contain** it: block it, isolate affected devices and reset exposed passwords.

## Limitations

- The dashboard reflects only the current scan session. It is not a live global threat feed.
- The route map is an illustrative visualisation.
- A clean result does not guarantee that an address is safe.
