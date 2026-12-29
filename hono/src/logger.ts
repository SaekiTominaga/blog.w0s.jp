import { env } from '@w0s/env-value-type';
import { type Transporter, createTransport } from 'nodemailer';
import winston from 'winston';
import TransportStream from 'winston-transport';

class EmailTransport extends TransportStream {
	readonly #transporter: Transporter;

	constructor(options: TransportStream.TransportStreamOptions) {
		super(options);

		this.#transporter = createTransport({
			port: env('MAIL_PORT', 'number'),
			host: env('MAIL_SMTP'),
			auth: {
				user: env('MAIL_USER'),
				pass: env('MAIL_PASSWORD'),
			},
		});
	}

	override async log(info: winston.LogEntry, next: () => void): Promise<void> {
		this.emit('logged', info);

		// @ts-expect-error: ts(2538)
		const text = info[Symbol.for('message')] as string;

		await this.#transporter.sendMail({
			from: env('MAIL_FROM'),
			to: env('LOGGER_MAIL_TO'),
			subject: env('LOGGER_MAIL_TITLE'),
			text: text,
		});

		next();
	}
}

const logger = winston.createLogger(
	env('NODE_ENV') !== 'production'
		? {
				level: 'silly',
				format: winston.format.combine(
					winston.format.colorize(),
					winston.format.printf(({ level, message, label }) => `[${level}] ${typeof label === 'string' ? `${label} - ` : ''}${String(message)}`),
				),
				transports: [new winston.transports.Console()],
			}
		: {
				level: 'info',
				format: winston.format.combine(
					winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
					winston.format.printf(
						({ level, message, timestamp, label }) =>
							`${String(timestamp)} [${level.toUpperCase()}] ${typeof label === 'string' ? `${label} - ` : ''}${String(message)}`,
					),
				),
				transports: [
					new winston.transports.File({
						filename: `${env('ROOT')}/${env('LOGGER_FILE_HONO')}`,
					}),
					new EmailTransport({
						level: 'error',
					}),
				],
			},
);

export default logger;
