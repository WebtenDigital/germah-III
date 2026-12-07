import { fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import nodemailer from 'nodemailer';
import type { Actions } from './$types';

// This page posts a form, so it is rendered on the server rather than prerendered.
export const prerender = false;

const TOPICS = ['A proposal', 'Consulting services', 'Supplies quote', 'Something else'];

const escape = (s: string) =>
	s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const field = (data: FormData, key: string, max = 200) => String(data.get(key) ?? '').trim().slice(0, max);

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();

		// Honeypot: real people never fill this hidden field.
		if (field(data, 'company_website')) return { success: true };

		const values = {
			topic: TOPICS.includes(field(data, 'topic')) ? field(data, 'topic') : TOPICS[0],
			name: field(data, 'name'),
			organisation: field(data, 'organisation'),
			email: field(data, 'email'),
			phone: field(data, 'phone', 40),
			message: field(data, 'message', 5000)
		};

		const errors: Record<string, string> = {};
		if (!values.name) errors.name = 'Please enter your name.';
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Please enter a valid email address.';
		if (values.message.length < 10) errors.message = 'Please tell us a little about the project.';
		if (Object.keys(errors).length) return fail(400, { values, errors });

		if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS) {
			console.error('Contact form: SMTP environment variables are not set.');
			return fail(500, { values, errors: { form: 'Sorry, the form is not available right now. Please email or call us.' } });
		}

		const transporter = nodemailer.createTransport({
			host: env.SMTP_HOST,
			port: Number(env.SMTP_PORT ?? 465),
			secure: Number(env.SMTP_PORT ?? 465) === 465,
			auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
		});

		const rows = [
			['Interested in', values.topic],
			['Name', values.name],
			['Organisation', values.organisation || '—'],
			['Email', values.email],
			['Phone', values.phone || '—']
		];

		try {
			await transporter.sendMail({
				from: `"Germah website" <${env.SMTP_USER}>`,
				to: env.CONTACT_TO || 'info@germahgroup.com',
				replyTo: values.email,
				subject: `Website enquiry: ${values.topic} — ${values.name}`,
				text: rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\n${values.message}`,
				html:
					rows.map(([k, v]) => `<p><strong>${k}:</strong> ${escape(v)}</p>`).join('') +
					`<p><strong>Message:</strong></p><p>${escape(values.message).replace(/\n/g, '<br>')}</p>`
			});
		} catch (e) {
			console.error('Contact form: sending failed', e);
			return fail(500, { values, errors: { form: 'Sorry, your message could not be sent. Please try again, or email us directly.' } });
		}

		return { success: true };
	}
};
